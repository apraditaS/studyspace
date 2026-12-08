<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="description" content="Organize your courses, manage assignments, and track your academic progress with StudySpace. Your space. Your pace.">

        <meta name="apple-mobile-web-app-title" content="StudySpace">
        
        <meta name="theme-color" content="#F3F2EA">
        @if (request()->routeIs('home'))
            <meta property="og:type" content="website">
            <meta property="og:site_name" content="StudySpace">
            <meta property="og:title" content="Your Personal Academic Workspace - StudySpace">
            <meta property="og:description"
                content="Organize your courses, manage assignments, and track your academic progress with StudySpace. Your space. Your pace.">
            <meta property="og:locale" content="en_US">
        @endif

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: #f3f2ea;
            }
        
            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <link rel="icon" href="{{ asset('favicon.ico') }}" sizes="any">
        <link rel="icon" href="{{ asset('favicon.svg') }}" type="image/svg+xml">
        <link rel="apple-touch-icon" href="{{ asset('apple-touch-icon.png') }}" sizes="180x180">

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ request()->routeIs('home')
                ? 'Your Personal Academic Workspace - ' . config('app.name', 'StudySpace')
                : config('app.name', 'StudySpace') }}
            </title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
