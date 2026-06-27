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

var JSDOMView = Class(function JSDOMView(_super) {

    "use strict";

    var self = this
    var DOMElement;

    this.init = function(aDOMElement) {
        
        self.setDOMElement(aDOMElement || self.createElement("div"));
    };

    this.context    = {};
    this.DOMElement = DOMElement;

    // SETTER GETTER
    Object.defineProperties(self, {
        "DOMElement": {
            get: function() {
                return setDOMElement;
            },
            set: function(newValue) {
                DOMElement = newValue;
            }
        }
    });

    this.setDOMElementContent = function(aContent1, aContent2) {

        self.empty();

        for (var i = 0; i < arguments.length; i++)
            self.DOMElement.appendChild(arguments[i]);
    };

    this.createElement = function() {

        return document.createElement.apply(document, arguments);
    };

    this.empty = function() {

        while (DOMElement.hasChildNodes())
            DOMElement.removeChild(DOMElement.lastChild);
    };

    this.setContext = function(aContext) {

        self.context = aContext;
    };
});

JSDOMView.empty = function(toBeEmptiedDOMElement) {

    new JSDOMView(toBeEmptiedDOMElement).empty();

    return true;
};
