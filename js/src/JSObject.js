/**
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


var JSObject = function JSObject() {

    "use strict";

    var isDescructed = false;

    this.destruct = function() {
        isDescructed = true;
    };
    this.init = function() {};

    Object.defineProperties(this, {
        "isDescructed": {
            get: function() {
                return isDescructed;
            }
        },
        
    });
};

/*Object.defineProperty(Object.prototype, "forEach", {
    enumerable: false,
    // configurable: false,
    // writable: false,
    value: function(handler) {
        for (var key in this)
            handler(this[key], key);
    }
});*/

JSObject.defaultArrayToObjectWithPropertyName = function(array, propertyName) {

    var newArray = [];
    
    array.forEach(function(arrayElement) {

        if (typeof arrayElement !== "object") {
            var object = {};
            object[propertyName] = arrayElement;
            newArray.push(object);
        }
        else {
            newArray.push(arrayElement);
        }
    });

    return newArray;
}
