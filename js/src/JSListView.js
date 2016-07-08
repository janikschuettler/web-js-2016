/*
 * Copyright (c) 2016 Janik S
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE. 
 */

var JSList = Class(function JSList(_super) {

    "use strict";

    var self = this;

    var data = [];

    var delegate, container, template;

    this.init = function() {
        
        
    };

    Object.defineProperties(this, {
        "delegate": {
            get: function() {
                return delegate;
            },
            set: function(newValue) {
                delegate = newValue;
            }
        },
        "container": {
            get: function() {
                return container;
            },
            set: function(newValue) {
                container = newValue;
                container.onscroll = onContainerScroll;
            }
        },
        "template": {
            get: function() {
                return template;
            },
            set: function(newValue) {
                template = newValue;
            }
        },
        "elements": {
            get: function() {
                return self.container.children;
            }
        },
        "data": {
            get: function() {
                return data;
            }
        }
    });

    this.extend = function(array) {

        if (!array) {

            array = [];

            for (var i = 0; i < delegate.numberOfIterations(); i++) {
                array.push(i);
            }
        }

        extendListWithArray(array);
    };

    this.empty = function() {
        
        data = [];
        container.empty();
    };

    function extendListWithArray(dataArray) {

        data.push.apply(data, dataArray);
        
        dataArray.forEach(function(arrayElement, iteration) {

            var newElement = JSElement.initFromHTMLTemplate(self.template);
                newElement = delegate.extendListViewWithElement(newElement, arrayElement, iteration);

            newElement.onclick = function(event) {

                log("it was clicked");

                delegate.listViewElementWasClicked(event, newElement, arrayElement);
            };

            container.appendChild(newElement);
        });
    }

    var lastScroll = 0,
        lastViewWasVisible = false,
        firstViewWasVisible = false;

    function onContainerScroll() {

        if (self.elements.length > 0 && lastScroll - 10 > container.scrollTop) {

            lastScroll = container.scrollTop;

            var isVisible = self.elements.first.isVisible;

            if (isVisible && isVisible !== firstViewWasVisible) {
                (delegate.firstListViewElementDidBecomeVisible || JSFunction.nothing)(self.data.first);
            }
            firstViewWasVisible = isVisible;
        }
        else if (self.elements.length > 0 && lastScroll + 10 < container.scrollTop) {

            lastScroll = container.scrollTop;

            var isVisible = self.elements.last.isVisible;

            if (isVisible && isVisible !== lastViewWasVisible) {
                (delegate.lastListViewElementDidBecomeVisible || JSFunction.nothing)(self.data.last);
            }
            lastViewWasVisible = isVisible;
        }
    };
});
