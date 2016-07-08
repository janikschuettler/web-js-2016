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

var uiview;

var JSUI = Class(JSMultiViewController, function JSUI(_super) {

    "use strict";

    var self = this;

    var viewTree = {};

    this.init = function() {
        
        self.name = "UI";
    };

    this.initView = function() {

        return _super.initViewFromURL(JSApplication.pathToSelf + "/views/JSUI.php");
    };

    this.initWithSoryboardArguments = function(viewHierachy) {

        var fullViewHierachy = {
            name: self.name,
            argument: {
                views: [viewHierachy]
            }
        };

        createViewHierachy(fullViewHierachy, viewTree);

        return new Promise(function(resolve, reject) {
            
            self.initView().then(function() {

                var promise1 = _super.initWithSoryboardArguments(fullViewHierachy.argument, "JSMultiViewController");
                var promise2 = self.performViewTransitionWithName(viewHierachy.name);

                Promise.all([promise1, promise2]).then(resolve, reject);

            }, reject);
        });
    };

    Object.defineProperties(this, {
        "viewTree": {
            get: function() {
                return viewTree;
            }
        }
    });

    _super.viewDidLoad = function() {
        
        self.parent = undefined;

        uiview = self.view;
        self.view = self.view.children[0];

        document.body.insertBefore(self.view, document.body.children[0]);
    };

    this.viewTreeForViewWithName = function(viewName) {

        var recurse = function(viewName, currentObject) {

            for (var key in currentObject) {

                if (key === viewName)
                    return [key];

                else if (currentObject[key]) {

                    var below = recurse(viewName, currentObject[key]);

                    if (below) {
                        below.unshift(key)
                        return below;
                    }
                }
            }

            return false;
        };

        return recurse(viewName, viewTree);
    };

    function createViewHierachy(viewHierachy, currentBrance) {

        if (viewHierachy.argument.views) {

            currentBrance[viewHierachy.name] = {};

            viewHierachy.argument.views.forEach(function(view) {
                createViewHierachy(view, currentBrance[viewHierachy.name]);
            });
        }
        else {
            currentBrance[viewHierachy.name] = 0;
        }
    }
});
