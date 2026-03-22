import urllib.request
import json

url = 'http://localhost:11434/api/generate'
data = {
    'model': 'llama2',
    'prompt': 'hi',
    'stream': False
}
headers = {'Content-Type': 'application/json'}

req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers=headers, method='POST')

try:
    with urllib.request.urlopen(req) as response:
        print('Status:', response.status)
        print('Response:', response.read().decode('utf-8'))
except Exception as e:
    print('Error:', e)