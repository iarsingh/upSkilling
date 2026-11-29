"""Execute every enabled lab; stop at the first failure."""
import argparse
import subprocess
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--full', action='store_true', help='Include DVC, MLflow, Feast, Evidently')
parser.add_argument('--gpu', action='store_true', help='Include PyTorch CPU/GPU training')
args = parser.parse_args()
commands = []
if args.full: commands.append(['data'])
commands.append(['experiments', *(['--mlflow'] if args.full else [])])
if args.full: commands.append(['features'])
commands.extend([
    ['monitor', *(['--evidently'] if args.full else [])],
    ['serving'], ['pipeline'],
])
if args.gpu: commands.append(['gpu'])
commands.append(['capstone', *(['--full'] if args.full else [])])
for command in commands:
    print('Running:', ' '.join(command), flush=True)
    subprocess.run([sys.executable, '-m', 'mlops.cli', *command], cwd=root, check=True)
print(f'Completed {len(commands)} projects successfully.', flush=True)
