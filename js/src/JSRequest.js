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

var JSRequest = Class(function JSRequest(_super) {

    "use strict";

    var self = this;

    var request;

    var requestData = {
        method: "GET",
        url: "",
        asyc: true,
        header: {},
        bodyData: null,
        getData: null,
        basicAuthUsername: null,
        basicAuthPassword: null
    };

    this.init = function(aUrl, aMethod) {

        self.url = aUrl;
        self.method = aMethod || "GET";
    };


    // GETTER SETTER
    Object.defineProperties(self, {
        "requestProperties": {
            get: function() {
                return requestData;
            },
            set: function(newValue) {
                requestData = newValue;
            }
        },
        "url": {
            get: function() {
                return requestData.url;
            },
            set: function(newValue) {
                requestData.url = newValue;
            }
        },
        "method": {
            get: function() {
                return requestData.method;
            },
            set: function(newValue) {
                requestData.method = newValue;
            }
        },
        "bodyData": {
            get: function() {
                return requestData.bodyData;
            },
            set: function(newValue) {
                requestData.bodyData = newValue;
            }
        },
        "header": {
            get: function() {
                return requestData.header;
            },
            set: function(newValue) {
                requestData.header = newValue;
            }
        },
        "xhr": {
            get: function() {
                return request;
            }
        },
        
    });

    // PUBLIC
    this.addRequestHeader = function(aRequestHeaderKey, aRequestHeaderValue) {

        requestData.header[aRequestHeaderKey] = aRequestHeaderValue;
    };

    this.download = function() {


    };

    this.send = function() {

        return new Promise(function(resolve, reject) {

            if (!requestData.url)
                return reject("NO URL SPECIFIED ERROR");

            request = self.createRequest();

            request.onabort = function() {

                var errorData = {

                };

                reject(new JSRequestError("requestAbort", -101, errorData));
            };

            request.onerror = function(error) {

                var errorData = {

                };

                console.error(error);

                reject(new JSRequestError("requestError", -100, errorData));
            };

            request.onload  = function() {

                try {
                    var responseDataJSON = JSON.parse(request.response);

                } catch (anError) {

                }

                var resolveArgument = responseDataJSON || request.response;

                if (request.status === 200) {
                    resolve(resolveArgument);
                }
                else {
                    reject(request);
                }
            };

            request.onprogress  = function() {};
            request.onreadystatechange  = function() {};

            request.ontimeout   = function() {

                var errorData = {

                };

                reject(new JSRequestError("requestTimeout", -102, errorData));
            };

            request.send(requestData.bodyData);
        });
    };

    this.createRequest = function() {

        var request = new XMLHttpRequest();

        request.open(requestData.method, 
                    requestData.url, 
                    requestData.asyc, 
                    requestData.basicAuthUsername, 
                    requestData.basicAuthPassword);

        for (var key in requestData.header) 
            request.setRequestHeader(key, requestData.header[key]);

        return request;
    };
});

JSRequest.get = function(url) {
    var request = new JSRequest(url);

    return request.send();
};

var JSRequestError = Class(JSError, function JSRequestError(_super) {

    "use strict";

    var self;

    this.init = function() {

        _super.init.apply(this, arguments);
        
        self = this;
        
    };
});
