

var A = Class(JSObject, function A(_super) {

    "use strict";

    var self = this;

    this.init = function() {

        log("init from A");
    };

    this.thisIsA = function() {

    };
});


var B = Class(A, function B(_super) {

    "use strict";

    var self = this;

    this.init = function() {

        log("init from B");
    };

    this.thisIsB = function() {
        
    };
});


var C = Class(JSMultiViewController, function C(_super) {

    "use strict";

    var self = this;

    this.init = function() {

        _super.init("bla");

        log("Init from C");
    };

    this.thisIsC = function() {
        
    };
});


var JSUI = Class(JSMultiViewController, function JSUI(_super) {

    "use strict";

    var self = this;

    this.init = function() {

        _super.init("bla");

        log("Init from C");
    };

    this.thisIsJSUI = function() {
        
    };
});

// var a = new A(1,2,3,4,5);
// var b = new B(1,2,3,4,5);
var c = new C(1,2,3,4,5);
