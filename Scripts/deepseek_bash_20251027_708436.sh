# Fine-tune Mistral for specific domains
python finetune.py \
  --model=mistral \
  --dataset=client_data.json \
  --output=client_custom_model