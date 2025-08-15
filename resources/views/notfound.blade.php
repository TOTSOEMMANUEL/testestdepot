<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Page is not found</title>
        @vite(['resources/css/app.css'])

        <script>
            (function () {
                window.Laravel = {
                    csrfToken: '{{csrf_token()}}'
                };
            })();
        </script>
    </head>

    <body class="hold-transition sidebar-mini">
        <div class="wrapper" id="app">
            <h1>the page you are looking for is not found...</h1>
        </div>
        @vite(['resources/js/app.js'])
    </body>
</html>
