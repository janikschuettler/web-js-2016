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

var JSTabViewController = Class(JSMultiViewController, function JSTabViewController(_super, _static) {

    "use strict";

    var self = this;

    var navigationTitle = "",
        navigationItems = {};

    /*this.initWithSoryboardArguments = function(someStoryboardArguments, parent) {

        var promise1 = _super.initViewFromURL(JSApplication.pathToSelf + "/views/JSTabView.php");
        var promise2 = _super.initWithSoryboardArguments(someStoryboardArguments, parent);

        return Promise.all([promise1, promise2]);
    };*/

    this.initView = function() {

        log("JSTabViewController.initView");

        return _super.initViewFromURL(JSApplication.pathToSelf + "/views/JSTabView.php");
    };

    this.initWithSoryboardArguments = function(someStoryboardArguments, parent) {

        log("JSTabViewController.initWithSoryboardArguments 1");

        return new Promise(function(resolve, reject) {

            log("JSTabViewController.initWithSoryboardArguments 2");
            log(self.view);
            
            self.initView().then(function() {

                log("JSTabViewController.initWithSoryboardArguments 3");
                log(self.view);

                _super.initWithSoryboardArguments(someStoryboardArguments, parent).then(resolve, reject);

                log("JSTabViewController.initWithSoryboardArguments 4");

            }, reject);
        });
    };

    _super.viewDidLoad = function() {

        self.initializeNavitationItems();

        self.navigationTitle = self.navigationTitle;
    };

    _super.viewControllerWasRegistered = function() {
        
        if (self.viewIsLoaded)
            self.initializeNavitationItems();
    }

    // EVENTS
    // new JSEvent("navigationItemWasClicked", self);

    // SETTER GETTER
    Object.defineProperties(_super, {
        "navigationTitle": {
            get: function() {
                return navigationTitle;
            },
            set: function(newValue) {
                navigationTitle = newValue;

                if (self.viewIsLoaded)
                    self.scope.navigationTitle.innerHTML = newValue;
            }
        },
        "navigationItems": {
            get: function() {
                return navigationItems;
            }
        },
        
    });

    // STATIC
    _static.navigationItemOptions = {
        position: {
            left: "left",
            right: "right"
        }
    };

    _super.viewDidLoad = function() {

        log("tab view did load");
    };

    _super.addActiveViewControllerToEnclosingView = function(newView) {

        self.scope.viewContent.appendChild(newView);
    };

    this.navigationItemWasClicked = function(identifier) {

        transitionTo(identifier);
    };

    // PUBLIC
    this.addNavigationItem = function(identifier, options) {

        if (!identifier)
            return;

        var options = options || {};
            options.position = options.position || _static.navigationItemOptions.position.left;

        var itemContainer = new JSElement("li");
            itemContainer.classList.add("nav-action");

        var view = options.view;

        if (!view) {
            var view = new JSElement("a");
            view.innerHTML = options.humanTabName || identifier;
        }

        itemContainer.appendChild(view);

        itemContainer.onclick = function() {
            self.navigationItemWasClicked(identifier);
        };

        if (options.position === _static.navigationItemOptions.position.right)
            self.scope.navigationItemsRight.appendChild(itemContainer);

        else
            self.scope.navigationItemsLeft.appendChild(itemContainer);

        navigationItems[identifier] = {
            container: itemContainer,
            name: identifier,
            options: options
        };
    };

    this.removeNavigationItem = function(identifier) {

        navigationItems[identifier].container.remove();
        delete navigationItems[identifier];
    };

    this.removeAllNavigationItems = function() {

        self.scope.navigationItemsLeft.empty();
        self.scope.navigationItemsRight.empty();
    };

    this.showNavigationView = function(identifier) {
        transitionTo(identifier);
    };

    this.initializeNavitationItems = function() {

        self.removeAllNavigationItems();

        for (var key in self.registeredViewControllers) {

            self.addNavigationItem(key, {
                humanTabName: key,
                position: _static.navigationItemOptions.position.left
            });
        }
    };

    // PRIVATE
    function transitionTo(key) {

        _super.performViewTransitionWithName(key);
    };
});
