FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY mlops ./mlops
RUN python -m mlops.cli serving --output /app/artifacts
RUN useradd --uid 10001 --create-home learner && chown -R learner:learner /app
USER 10001
EXPOSE 8000
CMD ["python", "-m", "mlops.serve", "--model", "/app/artifacts/model.json", "--host", "0.0.0.0"]
