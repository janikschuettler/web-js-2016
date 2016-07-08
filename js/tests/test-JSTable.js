var table = new JSTableView();

for (var i = 0; i < 10; i++) {

    var row = new JSTableRow();

    for (var j = 0; j < 4; j++) {

        var cell = new JSTableCell("Row " + i + ", Cell " + j);
        row.appendCell(cell);
    }

    table.appendRow(row);
}

document.body.appendChild(table.view);
