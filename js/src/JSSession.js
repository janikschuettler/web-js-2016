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

var JSSession = Class(function JSSession(_super) {

    "use strict";

    var self = this;
    var isActive, sessionContext;

    this.init = function() {
        
        initVariables();
    };

    function initVariables() {

        isActive        = false;
        sessionContext  = null;
    };

    // DELEGATES
    this.sessionContextIsRequested = function() {

        return Promise.reject();
    };

    // SETTER GETTER
    Object.defineProperties(self, {
        "isActive": {
            get: function() {
                return isActive;
            }
        },
        "sessionContext": {
            get: function() {
                return sessionContext;
            },
            set: function(newValue) {
                sessionContext = newValue;
            }
        }
    });

    this.requestSessionContext = function() {

        return new Promise(function(resolve, reject) {

            self.sessionContextIsRequested().then(function(sessionContext) {

                self.sessionContext = sessionContext;

                resolve(sessionContext);

            }, function() {

                reject(self.sessionContext);
            });
        });
    };

    // PUBLIC
    this.startSession = function(sessionContext) {

        isActive = true;

        if (sessionContext)
            self.sessionContext = sessionContext;
    };

    this.destroySession = function() {

        initVariables();

        // destroy session on server
    };
});
