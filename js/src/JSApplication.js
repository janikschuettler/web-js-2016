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

(function() {

    var pathToSelf  = "",
    pathToResources = "";

    var JSApplication = Class(function JSApplication(_super) {

        "use strict";

        var self = this;

        var delegate    = new JSApplicationDelegate();

        var storyboard;

        this.init = function() {

            window.ui = new JSUI();

            initializeEvents();
        };

        this.initWithStoryboard = function(aStoryboard) {
            
            storyboard = aStoryboard;

            parseStoryboard();

            return self;
        };

        // PRIVATE
        function parseStoryboard() {

            log(storyboard);

            pathToSelf      = storyboard.pathToSelfFramework;
            pathToResources = storyboard.pathToResources;
            delegate        = new window[storyboard.applicationController]();

            var userLocale  = navigator.language.slice(0, 2),
                appLocale   = storyboard.localization.supported.indexOf(userLocale) > -1 ? userLocale : storyboard.fallback || "en";

            var localization = new JSLocalization(appLocale);

            String.prototype.toLocaleString = localization.toLocaleString;

            localization.initWithResourcesPath(pathToResources).then(function() {

                ui.initWithSoryboardArguments(storyboard.storyboard.viewHierachy).then(function() {

                    initializeEvents();

                    var storyboardOptions = getParameterValueWithKey("storyboardOptions");

                    if (storyboardOptions) {

                        storyboardOptions = JSON.parse(storyboardOptions);

                        if (storyboardOptions.type === "activate") {

                            var resurse = function(viewObject, activateArray) {

                                var activateNext = function() {

                                    resurse(viewObject.activeViewControllers[activateArray[0]], activateArray.slice(1));
                                };

                                var transition = function() {

                                    viewObject.performViewTransitionWithName(activateArray[0], function(newViewObject) {

                                        if (storyboardOptions.viewName === activateArray[0] && typeof newViewObject[storyboardOptions.methodName] === "function") {
                                            newViewObject[storyboardOptions.methodName].apply(this, storyboardOptions.arguments);
                                        }

                                    }).then(activateNext);
                                };

                                if (activateArray.length > 0) {

                                    if (!viewObject.activeViewControllers[activateArray[0]]) {

                                        if (!storyboardOptions.waitForViews || activateArray.length < 2) {

                                                transition();
                                        }
                                        else {

                                            viewObject.didPerformViewTransition = function onTransition() {

                                                viewObject.removeEventHandler.didPerformViewTransition(onTransition);

                                                transition();
                                            };
                                        }
                                    }
                                    else
                                        activateNext();
                                }
                            };

                            var viewTree = ui.viewTreeForViewWithName(storyboardOptions.viewName).slice(1);

                            resurse(ui, viewTree);
                        }
                    }
                });


            }, function() {
                log("localization failed");
            });
        }

        function getParameterValueWithKey(getParameterKey) {

            return decodeURIComponent((location.search.match(new RegExp(getParameterKey + "=(.*?)(&|$)")) || [,""])[1])
        };

        function initializeEvents() {

            delegate.applicationDidFinishLaunching();

            window.onpagehide = delegate.applicationDidHide;
            window.onpageShow = delegate.applicationDidShow;
            window.ononline   = delegate.applicationDidGoOnline;
            window.onoffline  = delegate.applicationDidGoOffline;
        }
    });

    JSApplication.storyboardOptions = {
        "type": "activate",
        "viewName": "",
        "methodName": "",
        "waitForViews": false,
        "arguments": []
    };

    Object.defineProperties(JSApplication, {
        "pathToSelf": {
            get: function() {
                return pathToSelf;
            },
            set: function(newValue) {
                pathToSelf = newValue;
            }
        },
        "settings": {
            get: function() {

                var addPropertyObserver = function(key) {

                    var defineObject = {};

                    defineObject[key] = {
                        get: function() {
                            try {
                                return JSON.parse(localStorage[key])
                            } catch(e) {
                                if (localStorage[key] === "undefined")
                                    return undefined;
                                else if (localStorage[key] === "null")
                                    return null;
                                else
                                    return localStorage[key];
                            }
                        },
                        set: function(newValue) {
                            localStorage[key] = JSON.stringify(newValue);
                        },
                        enumerable: true
                    };

                    Object.defineProperties(object, defineObject);
                };

                var object = {};

                for (var key in localStorage) {
                    addPropertyObserver(key);
                }

                object.add = object.set = function(property, value) {
                    localStorage[property] = JSON.stringify(value);
                };

                object.clear = function() {
                    localStorage.clear();
                };

                return object;
            }
        }
    });

    window.JSApplication = JSApplication;
})();

var JSApplicationDelegate = Class(function JSApplicationDelegate(_super) {

    "use strict";

    var self = this;

    this.applicationDidFinishLaunching = function(aNotification) {};
    this.applicationWillTerminate = function(aNotification) {};
    this.applicationDidHide = function(aNotification) {};
    this.applicationDidShow = function(aNotification) {};
    this.applicationDidGoOffline = function(aNotification) {};
    this.applicationDidGoOnline = function(aNotification) {};
});
