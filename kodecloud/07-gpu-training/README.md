# CPU and GPU neural-network training

Install `requirements-gpu.txt` first. Run from the `kodecloud` root:

```bash
.venv/bin/python 07-gpu-training/run.py
```

Trains a small PyTorch neural network for 100 epochs on the same synthetic churn dataset.
Chooses CUDA, then Apple Metal (MPS), then CPU. CPU is a complete runnable fallback.
Actual GPU training requires compatible hardware, drivers, and a PyTorch build for that hardware.

Install the optional dependency:
```bash
.venv/bin/python -m pip install -r requirements-gpu.txt
```
Run the project, or require actual GPU hardware:
```bash
.venv/bin/python 07-gpu-training/run.py --require-gpu
```
Inspect `artifacts/training.json` for the selected device and initial/final loss,
and `weights.pt` for trained parameters. The lab fails if loss does not decrease.
This is a training-device exercise, not an unbiased evaluation benchmark; the capstone's
separate train/validation/test split demonstrates model evaluation.


Pass `--output /path/to/new/artifacts` to keep multiple independent runs.
