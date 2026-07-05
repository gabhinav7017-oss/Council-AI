.PHONY: install playground run test clean

install:
	uv sync

playground:
	uv run adk web app --host 127.0.0.1 --port 18081 --reload_agents

run:
	uv run python -m uvicorn server:app --host 0.0.0.0 --port 8001 --reload

test:
	uv run pytest

clean:
	python -c "import shutil, glob; [shutil.rmtree(p, ignore_errors=True) for p in glob.glob('.pytest_cache') + glob.glob('**/__pycache__', recursive=True)]"
