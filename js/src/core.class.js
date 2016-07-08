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

/**
 * Class constructor
 * @param {function} SuperClass [description]
 * @param {function} ChildClass [description]
 */
function Class(SuperClass, ChildClass) {

    "use strict";

    if (arguments.length === 1) {

        ChildClass = arguments[0];
        SuperClass = JSObject;
    }

    SuperClass = SuperClass || JSObject;

    var objectConstructor = function() { //log(arguments);

        var superClassObject, childClassObject, initializationReturn;

        var isSuperIndicator            = 123456789;

        // if SuperClass is already an object, add its properties, otherwise initialize the object
        if (typeof SuperClass === "object")

            // no need to initialize, SuperClass is already an object
            superClassObject            = SuperClass;

        else 

            // create a new object of SuperClass
            superClassObject            = new (Function.prototype.bind.apply(SuperClass, [null, isSuperIndicator]));

        // if the SuperClass has no init() method, add one
        // superClassObject.init           = superClassObject.init || function() {};

        // append SuperClass's properties to new ChildClass
        ChildClass.prototype            = superClassObject;
        ChildClass.prototype.constuctor = SuperClass;

        // Static properties of the class
        var staticProperties            = superClassObject.static || {};

        // create a new object of ChildClass and hand it its super class object
        childClassObject                = new ChildClass(superClassObject, staticProperties);

        if (childClassObject.construct)
            childClassObject            = childClassObject.construct.apply(childClassObject, []);

        childClassObject.static         = staticProperties;

        // only call the child's init
        if (!(arguments.length === 1 && arguments[0] === isSuperIndicator)) {

            // call ChildClass's init method if possible and store the return value
            initializationReturn        = childClassObject.init && childClassObject.init.apply(childClassObject, arguments);

            childClassObject            = initializationReturn || childClassObject;
        }

        // add the static properties to the object
        for (var key in staticProperties) {
            objectConstructor[key] = staticProperties[key];
        }

        return childClassObject;
    };

    // window[ChildClass.name] = objectConstructor;

    return objectConstructor;
}
