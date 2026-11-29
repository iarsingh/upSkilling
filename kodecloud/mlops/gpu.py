import json
from pathlib import Path
from .core import FEATURES, generate, save

def run(output, require_gpu=False):
    import torch
    torch.manual_seed(42)
    device = "cuda" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
    if require_gpu and device == "cpu": raise RuntimeError("No CUDA or Apple MPS GPU available")
    data=generate(); x=torch.tensor(data[FEATURES].values,dtype=torch.float32)
    y=torch.tensor(data.churn.values,dtype=torch.float32).reshape(-1,1)
    x=(x-x.mean(0))/x.std(0); x=x.to(device); y=y.to(device)
    model=torch.nn.Sequential(torch.nn.Linear(3,8),torch.nn.ReLU(),torch.nn.Linear(8,1)).to(device)
    optimizer=torch.optim.Adam(model.parameters(),lr=0.02); loss_fn=torch.nn.BCEWithLogitsLoss()
    initial=float(loss_fn(model(x),y).detach().cpu())
    for _ in range(100):
        optimizer.zero_grad(); loss=loss_fn(model(x),y); loss.backward(); optimizer.step()
    final=float(loss_fn(model(x),y).detach().cpu())
    if final >= initial: raise RuntimeError("Training failed to reduce loss")
    root=Path(output); root.mkdir(parents=True,exist_ok=True)
    torch.save(model.cpu().state_dict(),root/"weights.pt")
    result={"device":device,"initial_loss":initial,"final_loss":final,"epochs":100}
    save(root/"training.json",result); return result
