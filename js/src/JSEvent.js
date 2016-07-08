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


var JSEvent = Class(function JSEvent(_super) {

    "use strict";

    var self = this;

    var eventName   = "",
        handlers    = [];

    this.init = function(anEventName, toObject) {
        
        eventName = anEventName;

        if (toObject)
            self.writeEventToObject(toObject);
    };

    this.writeEventToObject = function(toObject) {

        if (!eventName)
            return false;

        toObject.removeEventHandler = toObject.removeEventHandler || {};

        toObject.removeEventHandler[eventName] = function(handler, event) {

            self.unsubscribe(handler);
        };

        Object.defineProperty(toObject, eventName, {
            get: function() {
                return function() {
                    return self.fire.apply(this, arguments);
                };
            },
            set: function(newValue) { 
                if (newValue)
                    self.subscribe(newValue);

                else
                    handlers = [];
            }
        });
    };
 
    this.subscribe = function(observerFunction) {

        if (observerFunction && typeof observerFunction === "function")
            handlers.push(observerFunction);
    };
 
    this.unsubscribe = function(handler) {

        handlers = handlers.filter(function(item) {

            if (item !== handler)
                return item;
        });
    };
 
    this.fire = function() {

        var scope   = this,
            args    = arguments;

        handlers.forEach(function(handler) {
            handler.apply(scope, args);
        });
    };
});
