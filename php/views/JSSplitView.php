<?php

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
