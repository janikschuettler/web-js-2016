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

var JSSplitViewController = Class(JSMultiViewController, function JSSplitViewController(_super) {

    "use strict";

    var self = this;

    var views;

    var masterWidth = 0.3;

    this.init = function() {

        _super.leaveObject = self;
    };

    this.initView = function() {

        return _super.initViewFromURL(JSApplication.pathToSelf + "/views/JSSplitView.php");
    };

    this.initWithSoryboardArguments = function(someStoryboardArguments, parent) {

        views = someStoryboardArguments;

        var storyboardArguments = {
            initialView: views.master.name,
            views: [views.master, views.slave]
        };

        return new Promise(function(resolve, reject) {
            
            self.initView().then(function() {

                _super.initWithSoryboardArguments(storyboardArguments, parent).then(resolve, reject);

            }, reject);
        });
    };

    Object.defineProperties(this, {
        "masterView": {
            get: function() {
                return self.scope.masterView;
            },
            set: function(newValue) {
                self.scope.masterView = newValue;
            }
        },
        "slaveView": {
            get: function() {
                return self.scope.slaveView;
            },
            set: function(newValue) {
                self.scope.slaveView = newValue;
            }
        },
        "master": {
            get: function() {
                return self.activeViewControllers[views.master.name];
            }
        },
        "slave": {
            get: function() {
                return self.activeViewControllers[views.slave.name];
            }
        },
        "masterWidth": {
            get: function() {
                return masterWidth;
            },
            set: function(newValue) {
                masterWidth = newValue;
                self.masterView.style.width = (masterWidth * 100) + "%";
                self.slaveView.style.width = ((1 - masterWidth) * 100) + "%";
            }
        }
    });

    _super.viewDidLoad = function() {

        self.masterWidth = self.masterWidth;
    };

    _super.addActiveViewControllerToEnclosingView = function(newView, viewControllerInformation) {

        if (viewControllerInformation.name === views.master.name) {
            self.masterView.setChild(newView);
        }
        else {
            self.slaveView.setChild(newView);
        }
    };

    this.activateSlaveView = function(handler) {
        
        return self.performViewTransitionWithName("Service", handler);
    };
});
