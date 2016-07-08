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


var JSElement = Class(function JSElement(_super) {

    "use strict";

    var self = this;

    var viewElement, observer;

    this.init = function(nodeName) {

        if (!nodeName)
            return null;
        
        viewElement = document.createElement(nodeName);

        addMutationObserverToElement(viewElement);

        viewElement.elements = {};

        return viewElement;
    };

    this.viewDidMutate = function(mutation) {

        for (var i = 0; i < mutation.addedNodes.length; i++) {

            addMutationObserverToElement(mutation.addedNodes[i]);
        }

        // parseIdElementsInElement(mutation.target);
    }

    function addMutationObserverToElement(element) {
         
        observer = new MutationObserver(function(mutations) {

            mutations.forEach(self.viewDidMutate);
        });
         
        observer.observe(element, { 
            attributes: true, 
            childList: true, 
            characterData: true 
        });
    }

    function parseIdElementsInElement(element) {

        var elementsWithIdAttributeInView = (element !== viewElement) ? 
            element.parentNode.querySelectorAll("*[id]") : 
            element.querySelectorAll("*[id]");

        for (var i = 0; i < elementsWithIdAttributeInView.length; i++) {

            viewElement.elements[elementsWithIdAttributeInView[i].id] = elementsWithIdAttributeInView[i];
        }
    }
});

JSElement.initFromHTMLTemplate = function(HTMLTemplate) {

    return JSElement.initFromHTMLSource(HTMLTemplate.innerHTML);
};

JSElement.initFromHTMLSource = function(HTMLSource) {
    
    viewElement = new JSElement("div");
    viewElement.classList.add("JSElementWrapDiv");
    viewElement.insertAdjacentHTML("afterbegin", HTMLSource);

    return viewElement;  
};


HTMLElement.prototype.setChild = function() {

    this.empty();
    this.appendChild.apply(this, arguments);
};

HTMLElement.prototype.remove = function() {

    this.parentNode.removeChild(this);
};

HTMLElement.prototype.empty = function() {

    while (this.hasChildNodes())
        try {
            this.removeChild(this.lastChild);
        } catch(e) {}
};

HTMLElement.prototype.get = function(selector) {

    return this.querySelectorAll(selector);
};

HTMLElement.prototype.click = function() {

    var event = new MouseEvent("click");
    this.dispatchEvent(event);
};

HTMLElement.prototype.contains = function(element) {

    while (element = element.parentElement) { 
        if (element === this) return true;
    }

    return false;
};

HTMLElement.prototype.hide = function() {
    this.viewWillHide(this.scope);
    this.classList.add("hide");
    this.viewDidHide(this.scope);
};

HTMLElement.prototype.unhide = function() {
    this.viewWillUnhide(this.scope);
    this.classList.remove("hide");
    this.viewDidUnhide(this.scope);
};

new JSEvent("viewWillHide", HTMLElement.prototype);
new JSEvent("viewDidHide", HTMLElement.prototype);
new JSEvent("viewWillUnhide", HTMLElement.prototype);
new JSEvent("viewDidUnhide", HTMLElement.prototype);

Object.defineProperties(HTMLElement.prototype, {
    "js": {
        get: function() {
            return this.getAttribute("js");
        },
        set: function(newValue) {
            this.setAttribute("js", newValue);
        }
    },
    "isVisible": {
        get: function() {
            var recurse = function(originalElement, parentElement) {

                var viewport = parentElement.getClientRects()[0],
                    bounds   = originalElement.getClientRects()[0];

                if (!viewport || !bounds)
                    return false;

                var isVisible = !(viewport.right < bounds.left || viewport.left > bounds.right || viewport.bottom < bounds.top || viewport.top > bounds.bottom);

                if (isVisible && parentElement.parentNode.getClientRects)
                    return recurse(originalElement, parentElement.parentNode);

                else
                    return isVisible;
            };

            return recurse(this, this.parentNode);
        }
    },
    "scope": {
        get: function() {
            var childScope  = {},
                selector    = "js";
                elements    = this.querySelectorAll("*[" + selector + "]");

            elements.forEach(function(element) {

                var elementName     = element.getAttribute(selector).split("."),
                    currentObject   = childScope;

                elementName.forEach(function(name, i) {

                    if (i < elementName.length - 1) {

                        currentObject[name] = currentObject[name] || {};

                        currentObject = currentObject[name];
                    }
                    else {

                        var defineObject = {};

                        defineObject[name] = {
                            get: function() {
                                return element;
                            },
                            set: function(newValue) {

                                var valueNodes = ["select", "input", "textarea"],
                                    newValue    = exists(newValue) ? newValue : "";

                                if (valueNodes.indexOf(element.nodeName.toLowerCase()) > -1) {
                                    element.value = newValue;
                                }
                                else {
                                    element.empty();
                                    element.insertAdjacentHTML("beforeEnd", newValue);
                                }
                            },
                            enumerable: true
                        };

                        try {
                            Object.defineProperties(currentObject, defineObject);
                        }
                        catch(e) {}
                    }
                });

            });

            return childScope;
        }
    }
});



NodeList.prototype.forEach = function(handler) {

    for (var i = 0; i < this.length; i++)
        handler(this[i], i);
};

Object.defineProperties(HTMLCollection.prototype, {
    "first": {
        get: function() {
            return this[0];
        },
        set: function(newValue) {
            this.first.remove();
            this.first.parentNode.insertBefore(newValue, this.first);
        }
    },
    "last": {
        get: function() {
            return this[this.length - 1];
        },
        set: function(newValue) {
            this.last.remove();
            this.first.parentNode.appendChild(newValue);
        }
    }
});
