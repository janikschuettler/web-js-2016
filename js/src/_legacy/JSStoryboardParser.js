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

var JSStoryboardParser = Class(function JSStoryboardParser(_super) {

    "use strict";

    var self = this
    var storyboard;

    this.init = function() {
        
    };

    // DELEGATES
    this.initialViewDidLoad = function() {};
    this.viewsDidLoad = function() {};

    // PUBLIC
    this.parseStoryboard = function(viewManagerStoryboard) {
        
        storyboard = viewManagerStoryboard;

        parseStoryboard(storyboard).then(function(theViews) {

            self.viewsDidLoad();

        }, function() {

            log("some views could not be loaded properly");
        });

        log(storyboard);
    };

    // PRIVATE
    function parseStoryboard(aStoryboard) {

        function indexOfInitialView(aStoryboard) {

            for (var i in aStoryboard.views)

                if (aStoryboard.views[i].id == aStoryboard.initialView)
                    return i;

            return -1;
        }

        var toBeParsedStoryboard        = aStoryboard.storyboard,
            toBeParsedStoryboardViews   = defaultStoryboardObject(toBeParsedStoryboard),
            initialViewIndex            = indexOfInitialView(toBeParsedStoryboard),
            promiseResultArray          = [];

        for (var i in toBeParsedStoryboardViews) {

            var currentViewObject = toBeParsedStoryboardViews[i];

            if (i !== initialViewIndex) {

                promiseResultArray.push(initView(currentViewObject));
            }
        }

        promiseResultArray.push(initView(toBeParsedStoryboardViews[initialViewIndex], true));

        return Promise.all(promiseResultArray);
    }

    function defaultStoryboardObject(aStoryboard) {

        var defaultedStoryboard = aStoryboard;

        for (var i in defaultedStoryboard.views) {

            var currentViewObject = defaultedStoryboard.views[i];

            currentViewObject.id = currentViewObject.id || currentViewObject.name.toLowerCase();
            currentViewObject.viewController = currentViewObject.viewController || 
                JSString.capitalize(currentViewObject.name) + "ViewController";
            currentViewObject.src = currentViewObject.src || currentViewObject.id + ".html";
            currentViewObject.src = (currentViewObject.src[0] == "/") ? currentViewObject.src : defaultedStoryboard.viewSourceDirectory + "/" + currentViewObject.src;
        }

        return defaultedStoryboard.views;
    }

    function initView(fromStoryboardViewObject, setViewActive) {

        var toBeParsedStoryboardView = fromStoryboardViewObject;

        if (!exists(window[toBeParsedStoryboardView.viewController]))
            return reject("VIEW CONTROLLER NOT FOUND");

        var viewController  = new window[toBeParsedStoryboardView.viewController](toBeParsedStoryboardView),
            viewLoadPromise = viewController.initViewFromURL(toBeParsedStoryboardView.src);

        // if (setViewActive)
        //     viewController.showView();

        return viewLoadPromise;
    }
});
