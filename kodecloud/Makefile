PYTHON ?= .venv/bin/python
.PHONY: setup tools test demo all-python serve image
setup:
	python3 -m venv .venv
	.venv/bin/python -m pip install -r requirements.txt
tools: setup
	$(PYTHON) -m pip install -r requirements-tools.txt
test:
	$(PYTHON) -m unittest discover -s tests -v
demo:
	$(PYTHON) -m mlops.cli capstone
all-python:
	$(PYTHON) -m mlops.cli experiments
	$(PYTHON) -m mlops.cli monitor
	$(PYTHON) -m mlops.cli serving
	$(PYTHON) -m mlops.cli pipeline
	$(PYTHON) -m mlops.cli capstone
serve: demo
	$(PYTHON) -m mlops.serve --model 08-capstone-churn-platform/artifacts/active-model.json
image:
	docker build -t kodecloud-mlops:local .
