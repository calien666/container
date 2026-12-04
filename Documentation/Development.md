# Tests and coding guidelines

Run the test suite:

```bash
composer install
Build/Scripts/runTests.sh -s unit
Build/Scripts/runTests.sh -s functional
Build/Scripts/runTests.sh -s acceptance
```

`Tests/README.md` explains how to run the tests locally the way GitHub Actions runs them.

Check the coding guidelines:

```bash
php -d memory_limit=2G .Build/bin/phpstan analyse -c Build/phpstan14.neon
php -d memory_limit=2G .Build/bin/php-cs-fixer fix --config=Build/php-cs-fixer.php --dry-run --stop-on-violation --using-cache=no
```

Bugs and feature requests: [GitHub issues](https://github.com/b13/container/issues).
