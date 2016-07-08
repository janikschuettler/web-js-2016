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

var JSMessage = Class(JSViewController, function JSMessage(_super) {

    "use strict";

    var self = this;

    var label, button;

    this.init = function(aText) {
        
        self.initView();

        self.text = aText;
    };

    this.initView = function() {

        var element = new JSElement("div");
            label   = new JSElement("label");
            button  = new JSElement("button");

        label.innerHTML = "";
        button.innerHTML = "OK";

        element.appendChild(label);
        element.appendChild(button);

        button.onclick = _super.removeViewFromWindow;

        return _super.initWithView(element);

        // return _super.initViewFromURL(JSApplication.pathToSelf + "/views/JSSplitView.php");
    };

    // GETTER SETTER
    Object.defineProperties(self, {
        "text": {
            get: function() {
                return label.innerText;
            },
            set: function(newValue) {
                label.innerText = newValue;
            }
        }
    });
});

var JSMessage2 = Class(function JSMessage2(_super) {

    "use strict";

    var self = this;

    var text;

    this.init = function(aText) {

        text = aText;

        var element = new JSElement("div");
        var label   = new JSElement("label");
        var button  = new JSElement("button");

        label.innerHTML = text;
        button.innerHTML = "OK";

        element.appendChild(label);
        element.appendChild(button);

        button.onclick = _super.removeViewFromWindow;

        _super.initWithDOM(element);
    };

    // GETTER SETTER
    Object.defineProperties(self, {
        "text": {
            get: function() {
                return text;
            },
            set: function(newValue) {
                text = newValue;
            }
        },
        "name": {
            get: function() {
                return name;
            },
            set: function(newValue) {
                name = newValue;
                viewWrapper.view.dataset.viewName = name;
            }
        }
    });

    _super.viewDidAppear = function() {

        log("Message should now be active");
    };

    _super.viewWillDisappear = function() {

        log("Message should now be inactive");
        return confirm("View wants to disappear, should we allow it to do so?");
    };

    this.show = function() {

        var transition = {
            targetView: _super,
            hideActiveElements: false,
            action: JSViewTransition.action.show,
            animation: {
                kind: JSViewTransition.animation.jumping,
                duration: 10
            }  
        };

        ui.addActiveViewControllerToEnclosingView(self.view);

        // _super.performViewTransition(transition);
    };
});

