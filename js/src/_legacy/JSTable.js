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

var JSTableView = Class(JSView, function JSTableView(_super) {

    "use strict";

    var self = this;
    var tableHeaderRow = [], 
        tableRowVector = [], 
        tableHeadDOMElement, tableBodyDOMElement;

    var view;

    this.init = function() {

        _super.view = new JSElement("table");

        _super.view.classList.add("table");

        self.empty();
    };

    // GETTER SETTER
    this.setHeaderRow = function(aTableHeaderRow) {

        tableHeaderRow = aTableHeaderRow;

        tableHeadDOMElement.empty();

        tableHeadDOMElement.appendChild(tableHeaderRow.view);
    };

    this.empty = function() {

        _super.empty();

        tableHeadDOMElement = new JSElement("thead");
        tableBodyDOMElement = new JSElement("tbody");

        self.view.appendChild(tableHeadDOMElement);
        self.view.appendChild(tableBodyDOMElement);
    };

    // PUBLIC
    this.prependRow = function(tableRow) {

        tableRowVector.unshift(tableRow);
        tableBodyDOMElement.insertBefore(tableRow.view, _super.view.children[0]);
    };

    this.appendRow = function(tableRow) {

        tableRowVector.push(tableRow);
        tableBodyDOMElement.appendChild(tableRow.view);
    };

    this.logTable = function() {

        var tableMatrix = [];

        for (var i in tableRowVector) {

            var rowCellVector = tableRowVector[i].rowCellVector();
            tableMatrix.push([]);

            for (var j in rowCellVector) {

                tableMatrix[i].push(rowCellVector[j].cellTextLabel());
            }
        }

        console.table(tableMatrix);
    };
});

var JSTableRow = Class(JSView, function JSTableRow(_super) {

    "use strict";

    var self = this;

    var rowCellVector = [];

    this.init = function() {

        self.view = new JSElement("tr");
    };

    this.rowCellVector = function() {

        return rowCellVector;
    };

    this.prependCell = function(tableCell) {

        rowCellVector.unshift(tableCell);
        self.view.insertBefore(tableCell.view, self.view.children[0]);
    };

    this.appendCell = function(tableCell) {

        rowCellVector.push(tableCell);
        self.view.appendChild(tableCell.view);
    };
});

var JSTableCell = Class(JSView, function JSTableCell(_super) {

    "use strict";

    var self = this;
    var cellTextLabel;

    this.init = function(aCellTextLabel) {

        self.view = new JSElement("td");

        self.setCellTextLabel(aCellTextLabel || "");
    };

    this.cellTextLabel = function() {
        return cellTextLabel;
    };

    this.setCellTextLabel = function(aCellTextLabel) {
        cellTextLabel = aCellTextLabel;
        self.view.innerHTML = aCellTextLabel;
    };
});

var JSTableHeaderCell = Class(JSTableCell, function JSTableHeaderCell(_super) {

    "use strict";

    var self = this;
    var cellTextLabel;

    this.init = function(aCellTextLabel) {

        self.view = new JSElement("th");

        self.setCellTextLabel(aCellTextLabel || "");
    };
});
