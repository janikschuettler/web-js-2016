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

var JSMenuViewController = Class(JSViewController, function JSMenuViewController(_super) {

    "use strict";

    var self = this,
        items = [];

    var dropdownContainer, menuContainer;

    this.init = function() {
        
        self.initView();
    };

    this.initView = function() {

        menuContainer = new JSElement("ul");
        menuContainer.classList.add("dropdown-menu");

        dropdownContainer = new JSElement("div");
        dropdownContainer.classList.add("dropdown");
        dropdownContainer.appendChild(menuContainer);

        _super.initWithView(dropdownContainer);

        return self;
    };

    Object.defineProperties(this, {
        "items": {
            get: function() {
                return items;
            },
            set: function(newValue) {
                self.addItems(newValue);
            }
        },
        "isOpen": {
            get: function() {
                return dropdownContainer.classList.contains("open");
            }
        }
    });

    this.addItem = function(menuItem, atIndex) {

        if (atIndex) {
            items.splice(atIndex + 1, 0, menuItem);
            menuItem.view.insertAfter(items[atIndex].view);
        }
        else if (atIndex < 0) {
            items.unshift(menuItem);
            menuItem.view.insertBefore(items[0].view);
        }
        else  {
            items.push(menuItem);
            menuContainer.appendChild(menuItem.view);
        }
    };

    this.addItems = function(menuItems) {

        menuItems.forEach(function(menuItem) {
            self.addItem(menuItem);
        });
    };

    this.open = function() {

        setTimeout(ui.view.addEventListener, 10, "click", self.close);

        dropdownContainer.classList.add("open");
    };

    this.close = function() {

        ui.view.removeEventListener("click", self.close);

        dropdownContainer.classList.remove("open");
    };

    function onUiClicked(event) {

        if (self.isOpen && !menuContainer.parentNode.contains(event.target))
            self.close();
    }
});

var JSMenuViewItem = Class(JSViewController, function JSMenuViewItem(_super, _static) {

    "use strict";

    var self = this;

    var menuItem, menuItemLink;
    var text, type, disabled, helpText, href;

    this.init = function(aText, itemWasClickedHandler) {

        self.initView();
        
        self.text     = aText || "";
        self.type     = _static.type.normal;
        self.disabled = false;
        self.helpText = "";
        self.href     = "";

        self.itemWasClicked = itemWasClickedHandler;
    };

    this.initView = function() {

        menuItem     = new JSElement("li");
        menuItemLink = new JSElement("a");

        menuItem.appendChild(menuItemLink);

        menuItem.onclick = function(event) {

            self.itemWasClicked(self, event);
        };

        _super.initWithView(menuItem);

        return self;
    };

    new JSEvent("itemWasClicked", self);

    Object.defineProperties(this, {
        "text": {
            get: function() {
                return text;
            },
            set: function(newValue) {
                text = newValue;

                if (self.type === _static.type.header) {
                    menuItem.empty();
                    menuItem.innerHTML = newValue;
                }
                else {
                    menuItem.appendChild(menuItemLink);
                    menuItemLink.innerHTML = newValue;
                }
            }
        },
        "type": {
            get: function() {
                return type;
            },
            set: function(newValue) {
                type = newValue;

                menuItem.classList.remove("divider");
                menuItem.classList.remove("dropdown-header");

                if (newValue === _static.type.separator) {
                    menuItem.classList.add("divider");
                }
                else if (newValue === _static.type.header) {
                    menuItem.classList.add("dropdown-header");
                    self.text = self.text;
                }
            }
        },
        "disabled": {
            get: function() {
                return disabled;
            },
            set: function(newValue) {
                disabled = newValue;

                if (newValue)
                    menuItem.classList.add("disabled");
                else
                    menuItem.classList.remove("disabled");
            }
        },
        "helpText": {
            get: function() {
                return helpText;
            },
            set: function(newValue) {
                helpText = newValue;

                if (newValue)
                    menuItem.setAttribute("title", newValue);
                else
                    menuItemLink.removeAttribute("title");
            }
        },
        "href": {
            get: function() {
                return href;
            },
            set: function(newValue) {
                href = newValue;

                if (newValue)
                    menuItemLink.setAttribute("href", newValue);
                else
                    menuItemLink.removeAttribute("href");
            }
        }
    });

    _static.type = {
        normal: "normal",
        danger: "danger",
        separator: "separator",
        header: "header"
    };
});
