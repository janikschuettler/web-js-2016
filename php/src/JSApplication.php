<?php

class JSApplication {

    public function __construct() {
    }

    static function redirectPageToURL($toURL) {

        header("Location: " . $toURL);
        echo "<a href='" . $toURL . "'><button>Redirect</button></a>";
        die();
    }

    static function setApplicationRootPathByRootFolder($rootFolder) {

        $rootFolder = ($rootFolder[0] == "/") ? $rootFolder : "/" . $rootFolder;
        $rootFolder = ($rootFolder[strlen($rootFolder) - 1] == "/") ? $rootFolder : $rootFolder . "/";

        $rootPath = substr($_SERVER["REQUEST_URI"], 0, strpos($_SERVER["REQUEST_URI"], $rootFolder)) . $rootFolder;

        define("JSApplicationRootPath", $rootPath);
    }
}

?>
