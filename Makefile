.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara586 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara586 demo

grafico:
	./bin/ara586 grafico > assets/grafico.svg

serve:
	./bin/ara586 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara586 grafico > /tmp/ara586-grafico-check.svg
	diff assets/grafico.svg /tmp/ara586-grafico-check.svg
	./bin/ara586 demo > /dev/null

clean:
	rm -rf node_modules dist
