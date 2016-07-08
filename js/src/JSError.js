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


var userInfo = {
    JSLocalizedDescriptionKey:              "",
    JSFilePathErrorKey:                     "",
    JSStringEncodingErrorKey:               "",
    JSUnderlyingErrorKey:                   "",
    JSURLErrorKey:                          "",
    JSLocalizedFailureReasonErrorKey:       "",
    JSLocalizedRecoverySuggestionErrorKey:  "",
    JSLocalizedRecoveryOptionsErrorKey:     "",
    JSRecoveryAttempterErrorKey:            "",
    JSHelpAnchorErrorKey:                   "",
    JSURLErrorFailingURLErrorKey:           "",
    JSURLErrorFailingURLStringErrorKey:     "",
    JSURLErrorFailingURLPeerTrustErrorKey:  ""
};

var JSError = Class(function JSError(_super) {

    "use strict";
     
    var self = this;

    var domain, code, userInfo;

    /**
     * Create a JSError
     * @param  {string} domain   The error domain
     * @param  {integer} code    The error code for the error.
     * @param  {string/object} aDescriptionOrUserInfo The userInfo dictionary for the error.
     */
    this.init = function(aDomain, aCode, aDescriptionOrUserInfo) {

        if (arguments.length < 2)
            return false;

        domain      = aDomain;
        code        = aCode;
        userInfo    = typeof aDescriptionOrUserInfo === "string" ? {description: aDescriptionOrUserInfo} : {};
        userInfo    = typeof aDescriptionOrUserInfo === "object" ? aDescriptionOrUserInfo : userInfo;

        userInfo.description                    = userInfo.description || "";
        userInfo.localizedDescription           = JSString.toLocaleString(userInfo.localizedDescriptionKey) || 
                                                  JSString.toLocaleString("error." + domain + "." + code) || 
                                                  userInfo.localizedDescription || "";
        userInfo.localizedRecoveryOptions       = JSString.toLocaleString(userInfo.localizedRecoveryOptionskey) || 
                                                  userInfo.localizedRecoveryOptions || "";
        userInfo.localizedRecoverySuggestion    = JSString.toLocaleString(userInfo.localizedRecoverySuggestionKey) || 
                                                  userInfo.localizedRecoverySuggestion || "";
        userInfo.localizedFailureReason         = JSString.toLocaleString(userInfo.localizedFailureReasonKey) || 
                                                  userInfo.localizedFailureReason || "";
    };

    // GETTER SETTER
    Object.defineProperties(self, {
        "domain": {
            get: function() {
                return domain;
            }
        },
        "code": {
            get: function() {
                return code;
            }
        },
        "userInfo": {
            get: function() {
                return userInfo;
            }
        },
        "description": {
            get: function() {
                return userInfo.description;
            }
        },
        "localizedDescription": {
            get: function() {
                return userInfo.localizedDescription;
            }
        },
        "localizedRecoveryOptions": {
            get: function() {
                return userInfo.localizedRecoveryOptions;
            }
        },
        "localizedRecoverySuggestion": {
            get: function() {
                return userInfo.localizedRecoverySuggestion;
            }
        },
        "localizedFailureReason": {
            get: function() {
                return userInfo.localizedFailureReason;
            }
        }
    });

    this.throw = function() {

        throw self;
    };

    this.toString = function() {

        var description = self.localizedDescription || self.description || "";
            description = description ? ": " + description : "";

        return self.domain + "." + self.code + description;
    };
});

