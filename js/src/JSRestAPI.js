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

var JSRestAPIObject = Class(function JSRestAPIObject(_super) {

    "use strict";

    var self = this;
    var api;

    this.init = function(anApi) {

        if (!exists(anApi.url))
            return false;
        
        api         = anApi;

        api.name    = api.name      || api.url.split("?")[0];
        api.method  = api.method    || "GET";
        api.type    = api.type      || "normal";
    };


    Object.defineProperties(self, {
        "apiName": {
            get: function() {
                return api.name;
            }
        },
        "type": {
            get: function() {
                return api.type;
            },
            set: function(newValue) {
                api.type = newValue;
            }
        }
    });

    this.resolveURL = function(restParameters) {

        var url, bodyData;

        restParameters  = restParameters || {};
        url             = api.url;
        bodyData        = restParameters.bodyData;
        bodyData        = (!(bodyData instanceof FormData) && typeof bodyData === "object") ? JSON.stringify(bodyData) : bodyData;
        bodyData        = bodyData || JSON.stringify({});

        delete restParameters.bodyData;

        for (var key in restParameters) {

            var replaceWith = (exists(restParameters[key])) ? restParameters[key] : "";

            url = url.replace(new RegExp("{" + key + "}", "g"), replaceWith);
        }

        url = url.replace(/{.*?}/g, "");
        
        return {
            url: url,
            bodyData: bodyData,
            api: api
        };
    };
});

JSRestAPIObject.type = {
    upload: "upload",
    download: "download",
    normal: "normal"
};

var JSRestAPI = Class(function JSRestAPI(_super) {

    "use strict";

    var self, api, APIBaseURL;

    this.init = function(restAPIStructure) {
        
        self = this;
        api = {};
        APIBaseURL = restAPIStructure.APIBaseURL;

        for (var i in restAPIStructure.apis) {

            self.addApi(restAPIStructure.apis[i]);
        }
    };

    this.apis = function() {

        return self.api;
    };

    this.addApi = function(anApi) {

        var apiObject               = new JSRestAPIObject(anApi);

        api[apiObject.apiName]      = apiObject;
        self.api[apiObject.apiName] = apiWasCalled(apiObject);
    };

    function apiWasCalled(apiObject) {

        return function() {

            var apiData         = apiObject.resolveURL.apply(self, arguments),
                request         = new JSRequest(APIBaseURL + apiData.url);

            request.method      = apiData.api.method;
            request.bodyData    = apiData.bodyData;
            
            request.addRequestHeader("Accept", "application/json");

            if (apiObject.type !== JSRestAPIObject.type.upload)
                request.addRequestHeader("Content-Type", "application/json;charset=UTF-8");

            if (apiObject.type === JSRestAPIObject.type.download)
                request.responseType = "arraybuffer";


            return request;
        };
    }

    this.api = {};
});
