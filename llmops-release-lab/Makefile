PYTHON ?= python3

.PHONY: test run evaluate

test:
	$(PYTHON) -m unittest discover -s tests -v

run:
	$(PYTHON) -m llmops serve

evaluate:
	$(PYTHON) -m llmops evaluate --version v2
