CHROME ?= /Applications/Google Chrome.app/Contents/MacOS/Google Chrome
PORT ?= 8123

# Local server that tells the browser not to cache, so edited files show up on a normal reload
serve:
	python3 -c 'import http.server as h; \
	h.SimpleHTTPRequestHandler.end_headers = lambda s, end=h.SimpleHTTPRequestHandler.end_headers: (s.send_header("Cache-Control", "no-store"), end(s)); \
	h.test(h.SimpleHTTPRequestHandler, port=8000, bind="127.0.0.1")'

# Runs test.html in headless Chrome. Or open http://127.0.0.1:8000/test.html to see it in a browser.
test:
	@python3 -m http.server $(PORT) --bind 127.0.0.1 >/dev/null 2>&1 & server=$$!; sleep 1; \
	out=$$("$(CHROME)" --headless=new $(CHROME_FLAGS) --enable-unsafe-swiftshader --use-angle=swiftshader \
		--virtual-time-budget=20000 --dump-dom http://127.0.0.1:$(PORT)/test.html 2>/dev/null \
		| sed -n '/<pre id="out">/,/<\/pre>/p' | sed -e 's/<[^>]*>//g' -e 's/^ *//'); \
	kill $$server; wait $$server 2>/dev/null; echo "$$out"; echo "$$out" | grep -q '^PASSED'
