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

var JSViewController = Class(function JSViewController(_super) {

    "use strict";

    var self = this;

    var delegate = new JSFunction.nothing(),
        view     = new JSElement("div");

    var name, parent;

    this.initWithView = function(aView) {

        self.view = aView;

        self.viewDidLoad(self.scope);

        return self;
    };

    this.initViewFromURL = function(fromURL) {

        if (fromURL) {

            return new Promise(function(finishedLoadingSuccessfully, loadingViewFailed) {

                var request = new JSRequest(fromURL, "GET");

                request.send().then(function(viewHTMLSource) {

                    var parsedHTMLView = JSElement.initFromHTMLSource(viewHTMLSource);

                    self.initWithView(parsedHTMLView);

                    finishedLoadingSuccessfully(parsedHTMLView);

                }, loadingViewFailed);
            });
        }
        else {

            return Promise.reject(view);
        }
    };

    this.initWithSoryboardArguments = function(storyboardArguments, myParent, viewControllerName) {

        parent = myParent;

        return new Promise(function(loaded, loadingFailed) {

            var viewSourcePath = storyboardArguments.viewSourcePath;

            if (!viewSourcePath)
                loadingFailed();

            self.initViewFromURL(viewSourcePath).then(function() {

                loaded(self);

            }, loadingFailed);
        });
    };

    this.destruct = function() {

        _super.destruct();

        parent = undefined;
    };

    // EVENTS
    new JSEvent("viewDidLoad", self);
    new JSEvent("viewWillAppear", self);
    new JSEvent("viewDidAppear", self);
    new JSEvent("viewWillDisappear", self);
    new JSEvent("viewDidDisappear", self);

    new JSEvent("userRequestedEnter", self);
    new JSEvent("userRequestedEscape", self);

    // GETTER SETTER
    Object.defineProperties(this, {
        "name": {
            get: function() {
                return name;
            },
            set: function(newValue) {
                name = newValue;

                if (self.viewIsLoaded)
                    self.view.dataset.viewName = name;
            }
        },
        "delegate": {
            get: function() {
                return delegate;
            },
            set: function(newValue) {
                delegate = newValue;
            }
        },
        "scope": {
            get: function() {
                return self.view.scope;
            }
        },
        "view": {
            get: function() {
                return view;
            },
            set: function(newValue) {
                view = newValue;

                setViewEvents();
            }
        },
        "viewIsLoaded": {
            get: function() {
                return self.view && self.view.children.length !== 0;
                return viewIsLoaded;
            }
        },
        "parent": {
            get: function() {
                return parent;
            },
            set: function(newValue) {
                parent = newValue;
            }
        }
    });

    self.viewDidLoad = function() {

        var selectors = {
            action: "js-action",
            actionType: "js-action-type",
            actionContext: "js-action-context"
        };

        var i = "";

        while (self.view.get("*[" + selectors.action + i + "]").length > 0) {

            var elementsWithAction = self.view.get("*[" + selectors.action + i + "]");

            elementsWithAction.forEach(function(elementWithAction) {

                var actionName      = elementWithAction.getAttribute(selectors.action + i),
                    actionType      = elementWithAction.getAttribute(selectors.actionType + i) || "click",
                    actionContext   = elementWithAction.getAttribute(selectors.actionContext + i);

                elementWithAction.addEventListener(actionType, function(event) {

                    if (self.delegate[actionName])
                        self.delegate[actionName].apply(this, [event, actionContext]);
                    else
                        throw new JSError("JSViewControllerError", 0, {
                            description: "Missing delegate method."
                        });
                });

                elementWithAction.removeAttribute(selectors.action);
                elementWithAction.removeAttribute(selectors.actionType);
            });

            i = !i ? 2 : i + 1;
        }
    };

    // PUBLIC
    this.showView = function() {

        self.viewWillAppear(self.scope);

        self.view.unhide();

        self.viewDidAppear(self.scope);
    };

    this.hideView = function() {

        self.viewWillDisappear(self.scope);

        self.view.hide();

        self.viewDidDisappear(self.scope);
    };

    // PRIVATE
    function setViewEvents() {

        self.view.onkeypress = function() {
            // ENTER
            // ESCAPE
        };
    };
});

JSViewController.storyboardArguments = {
    src: ""
}
