"""Entry point wrapper so both `python train.py` and `python train_model.py` work."""

from train_model import main

if __name__ == "__main__":
    main()
