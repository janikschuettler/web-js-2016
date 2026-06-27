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

var appUI = new window.JSUI();

(function() {

    var JSUIView = Class(function JSUIView(_super) {

        "use strict";

        var self = this;
        var id, viewDOMObject, storyboardObject, previousScrollPosition;

        var windowUI = appUI;

        this.init = function(aStoryboardObject) {
            
            id                  = "V" + Math.round(Math.random() * 1e10, 0);
            storyboardObject    = aStoryboardObject;

            previousScrollPosition = {
                scrollX: 0,
                scrollY: 0
            };
        };

        // DELEGATES
        this.viewDidLoad = function() {};
        this.viewWillAppear = function() {};
        this.viewDidAppear = function() {};
        this.viewWillDisappear = function() {};
        this.viewDidDisappear = function() {};

        // GETTER SETTER
        this.id = function() {return id};
        this.name = function() {

            return storyboardObject.name;
        };

        this.viewDOMObject = function() {return viewDOMObject};

        this.setViewDOMObject = function(aViewDOMObject) {

            viewDOMObject = aViewDOMObject;

            viewDOMObject.classList.add("jsview");

            self.addViewToUI();

            self.viewDidLoad();
        };

        // PUBLIC
        this.loadViewFromURL = function(fromURL) {

            return new Promise(function(resolve, reject) {

                var request = new JSRequest(fromURL, "GET");

                request.send().then(function(viewHTMLSource) {

                    var parsedHTMLView = document.createElement("div");
                    parsedHTMLView.innerHTML = viewHTMLSource;

                    self.setViewDOMObject(parsedHTMLView);

                    resolve(parsedHTMLView, viewHTMLSource);

                }, reject);

            });
        };

        this.showView = function(viewTransitionObject) {

            var viewTransitionObject = viewTransitionObject || {};

            return new Promise(function(showingViewSuccessful, showingViewRejected) {

                function makeViewActive() {

                    viewDOMObject.classList.add("active");

                    window.scrollTo(previousScrollPosition.scrollX, previousScrollPosition.scrollY);

                    self.viewDidAppear(); 

                    return showingViewSuccessful();
                }

                var viewWillAppearReturn = self.viewWillAppear(viewTransitionObject.targetViewCallArguments);

                if (viewWillAppearReturn instanceof Promise)
                    viewWillAppearReturn.then(makeViewActive, showingViewRejected);

                else if (viewWillAppearReturn === false)
                    return showingViewRejected();

                else
                    makeViewActive();
            });
        };

        this.hideView = function(viewTransitionObject) {

            var viewTransitionObject = viewTransitionObject || {};

            return new Promise(function(hidingViewSuccessful, hidingViewRejected) {

                function makeViewInactive() {

                    previousScrollPosition.scrollX = window.scrollX;
                    previousScrollPosition.scrollY = window.scrollY;

                    viewDOMObject.classList.remove("active");

                    self.viewDidDisappear();

                    return hidingViewSuccessful();
                }

                var viewWillAppearReturn = self.viewWillDisappear(viewTransitionObject.targetViewCallArguments);

                if (viewWillAppearReturn instanceof Promise)
                    viewWillAppearReturn.then(makeViewInactive, hidingViewRejected);

                else if (viewWillAppearReturn === false)
                    return hidingViewRejected();

                else
                    makeViewInactive();
            });
        };

        this.performViewTransition = windowUI.performViewTransition;

        this.addViewToUI = function() {

            windowUI.addViewToUI(self);
        };

        this.removeViewFromWindow = function() {

            if (self.viewWillDisappear() === false)
                return false;

            windowUI.removeViewFromUI(self);

            self.viewDidDisappear();

            return true;
        };

        // PRIVATE
        function t() {}
    });

    // window.JSUIView = JSUIView;

    window.JSUI.performViewTransition = appUI.performViewTransition;

})(window);
