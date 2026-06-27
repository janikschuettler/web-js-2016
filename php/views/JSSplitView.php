<?php

// sleep(10);
?>
<style scoped>
.JSSplitView,
.split-table,
.split-table td {
    height: 100%;
}
.split-table {
    width: 100%;
    padding: 0;
}
.split-table > * {
    height: 100%;
    padding: 0;
    float: left;
}
.masterView {
    margin-left: -1px;
    width: 35%;
}
.slaveView {
    width: auto;
    width: 65%;
}
.devider {
    width: 1px;
    height: 100%;
    cursor: col-resize;
    background-color: grey;
    margin: 0px;
}
</style>
<div class="JSSplitView">
    <div class="split-table container-fluid">
        <div js="masterView" class="masterView"></div>
        <div class="devider col-xs-1 hide"></div>
        <div js="slaveView" class="slaveView"></div>
    </div>
</div>
