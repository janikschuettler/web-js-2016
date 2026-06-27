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

var JSMultiViewController = Class(JSViewController, function JSMultiViewController(_super) {

    "use strict";

    var self = this;

    var registeredViewControllers, activeViewController, parent, storyboardArguments, leaveObject;

    var registeredViewControllers   = {},
        activeViewControllers       = {},
        singleViewMode              = false;

    this.init = function(name) {

        // _super.viewWrapper = new JSMultiView();

        self.name = name;
    };

    this.initWithChildObject = function(aLeaveObject) {
        leaveObject = aLeaveObject
    };

    this.initView = function() {
        return Promise.resolve();
    };

    this.initWithSoryboardArguments = function(someStoryboardArguments, myParent) {

        self.parent = myParent;

        self.storyboardArguments = someStoryboardArguments;

        var storyboardArguments = someStoryboardArguments || {};

        if (someStoryboardArguments) {

            var registereControllersString = "";

            if (storyboardArguments.views) {

                for (var i = 0; i < storyboardArguments.views.length; i++) {

                    registereControllersString += ", " + storyboardArguments.views[i].name;
                    self.registerViewControllerWithTransitionName(storyboardArguments.views[i].name, storyboardArguments.views[i]);
                }
            }

            singleViewMode = storyboardArguments.singleViewMode || false;
        }

        return new Promise(function(resolve, reject) {
            
            if (storyboardArguments.initialView) {
                self.performViewTransitionWithName(storyboardArguments.initialView).then(resolve, reject);
            }
            else {
                resolve();
            }           
        });
    };

    // GETTER SETTER
    Object.defineProperties(_super, {
        "activeViewControllers": {
            get: function() {
                return activeViewControllers;
            }
        },
        "registeredViewControllers": {
            get: function() {
                return registeredViewControllers;
            }
        },
        "singleViewMode": {
            get: function() {
                return singleViewMode;
            },
            set: function(newValue) {
                singleViewMode = newValue;
            }
        },
        "activeLeaveView": {
            get: function() {

                for (var key in activeViewControllers)
                    
                    return (!activeViewControllers[key].active) ? activeViewControllers[key] : activeViewControllers[key].active || self;

                return false;
            }
        },
        "leaveObject": {
            get: function() {
                return leaveObject;
            },
            set: function(newValue) {
                leaveObject = newValue;
            }
        },
        "storyboardArguments": {
            get: function() {
                return storyboardArguments;
            },
            set: function(newValue) {
                storyboardArguments = newValue;
            }
        }
    });

    // EVENTS
    new JSEvent("viewControllerWasRegistered", self);
    new JSEvent("viewControllerWasDeregistered", self);
    new JSEvent("willPerformViewTransition", self);
    new JSEvent("didPerformViewTransition", self);

    // PUBLIC
    this.performViewTransitionWithName = function(viewTransitionName, initializationHandler) {

        return new Promise(function(finishedViewTransition, viewTransitionFailed) {

            function performTransition() {

                var viewControllerOptions = registeredViewControllers[viewTransitionName];
                
                if (!viewControllerOptions) {
                    return viewTransitionFailed();
                }

                if (!window[viewControllerOptions.viewController]) {
                    throw new JSError("JSMultiViewError", 0, {
                        description: "ViewController '" + viewControllerOptions.viewController + "' could not be initialized"
                    });
                }

                self.willPerformViewTransition(viewTransitionName, viewControllerOptions);

                if (singleViewMode) {
                    for (var key in activeViewControllers) {
                        self.removeActiveViewControllerByName(key);
                    }
                }

                var newViewController = new (Function.prototype.bind.apply(window[viewControllerOptions.viewController], [viewControllerOptions.name]));

                newViewController.name = viewControllerOptions.name;

                var initPromise = newViewController.initWithSoryboardArguments.apply(newViewController, [viewControllerOptions.argument, leaveObject || self]);

                // maybe replace with newViewController.viewDidLoad?
                initPromise.then(function(args) {

                    (initializationHandler || JSFunction.nothing).apply(newViewController, [newViewController]);

                    newViewController.view.classList.add("fade");

                    setTimeout(function() {
                        newViewController.view.classList.add("in");
                    }, 2);

                    if (activateRegisteredViewController(newViewController, viewControllerOptions) !== false) {

                        finishedViewTransition(newViewController);
                    }
                    else
                        viewTransitionFailed();

                    self.didPerformViewTransition();

                }, viewTransitionFailed);
            }

            // if (self.viewIsLoaded)
                performTransition();

            // else
                // self.viewDidLoad = performTransition;
        });

    };

    self.viewWillDisappear = function() {

        for (var key in self.activeViewControllers) {
            self.activeViewControllers[key].viewWillDisappear.apply(this, arguments);
        }
    };

    self.viewDidDisappear = function() {

        for (var key in self.activeViewControllers) {
            self.activeViewControllers[key].viewWillDisappear.apply(this, arguments);
        }
    };

    function activateRegisteredViewController(viewController, viewControllerInformation) {

        if (!registeredViewControllers[viewController.name]) {

            console.warn("Cannot activate unregistered view controller: " + viewController.name);
            return false;
        }

        registeredViewControllers[viewController.name].viewControllerObject = viewController;
        activeViewControllers[viewController.name]                          = viewController

        viewController.requestViewTransitionFromController = self.performViewTransitionWithName;

        if (viewController.viewIsLoaded)
            addViewController(viewController, viewControllerInformation);

        else
            viewController.viewDidLoad = function() {
                addViewController(viewController, viewControllerInformation);
            };

        return true;
    };

    function addViewController(viewController, viewControllerInformation) {

        viewController.view.js = viewController.name;

        self.addActiveViewControllerToEnclosingView(viewController.view, viewControllerInformation);
        viewController.showView();
    }

    this.addActiveViewControllerToEnclosingView = function(newView) {

        self.view.appendChild(newView);
    };

    this.removeActiveViewControllerByName = function(viewControllerName) {

        var toBeRemovedViewController = activeViewControllers[viewControllerName];
        
        toBeRemovedViewController.hideView();

        toBeRemovedViewController.view.remove();

        toBeRemovedViewController.destruct();

        toBeRemovedViewController.requestViewTransitionFromController = null;

        delete activeViewControllers[viewControllerName];
    };

    this.registerViewControllerWithTransitionName = function(transitionName, viewControllerOptions) {

        registeredViewControllers[transitionName] = viewControllerOptions;

        self.viewControllerWasRegistered(registeredViewControllers[transitionName]);
    };

    this.deregisterViewControllerWithTransitionName = function(transitionName) {
        
        delete registeredViewControllers[transitionName];

        self.viewControllerWasDeregistered(transitionName);
    };
});

JSMultiViewController.viewControllerOptions = {
    "initialView": "",
    "singleViewMode": false,
    "views": [{
        "name": "",
        "viewController": "",
        "arguments": []
    }]
};
