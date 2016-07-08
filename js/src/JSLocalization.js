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

var JSLocalization = Class(function JSLocalization(_super) {

    "use strict";

    var self = this;

    var locale, strings;

    // INIT
    this.init = function(aLocale) {
        self.locale = aLocale;
    };

    this.initWithResourcesPath = function(resourcesPath) {

        return new Promise(function(resolve, reject) {
            
            JSRequest.get(resourcesPath + "/" + self.locale + ".lproj/strings.json").then(function(localizedSrings) {
                strings = localizedSrings;
                resolve();
            }, reject);
        });
    };

    // GETTER SETTER
    Object.defineProperties(this, {
        "locale": {
            get: function() {
                return locale;
            },
            set: function(newValue) {
                locale = newValue;
            }
        }
    });

    // PUBLIC
    this.localizeString = function(toBeLocalizedString, path) {

        if (strings[toBeLocalizedString]) {
            return strings[toBeLocalizedString];
        }
        else {
            return "";
        }

        var split = toBeLocalizedString.split("."), 
            string = strings;

        if (path) {
            var pathSplit = path.split(".")
            split.push.apply(split, pathSplit);
            log(split);
        }

        split.forEach(function(splitFragment) {

            string = string[splitFragment] || splitFragment;
        });

        return string;
    };

    this.toLocaleString = function(path) {

        return self.localizeString(this, path);
    };
});
