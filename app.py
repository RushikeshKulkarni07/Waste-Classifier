import os
from flask import Flask, send_from_directory, request, jsonify

from waste_predictor import predict_image_bytes, get_class_names

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'bmp'}

app = Flask(__name__, static_folder='frontend/dist', template_folder='frontend/dist')
app.config['MAX_CONTENT_LENGTH'] = 8 * 1024 * 1024  # 8 MB


def allowed_file(filename: str) -> bool:
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


@app.route('/classes', methods=['GET'])
def classes():
    try:
        return jsonify({'classes': get_class_names()})
    except Exception as exc:
        return jsonify({'error': str(exc)}), 500


@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image file part in the request.'}), 400

    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'No image file selected.'}), 400

    if not allowed_file(file.filename):
        return jsonify({'error': 'Unsupported file type. Upload PNG, JPG, JPEG or BMP.'}), 400

    image_bytes = file.read()
    try:
        result = predict_image_bytes(image_bytes)
    except Exception as exc:
        return jsonify({'error': str(exc)}), 500

    return jsonify(result)


@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_frontend(path):
    if path and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)

    index_file = os.path.join(app.template_folder, 'index.html')
    if os.path.exists(index_file):
        return send_from_directory(app.template_folder, 'index.html')

    return jsonify({
        'error': 'React frontend not built. Run npm install && npm run build in the frontend folder.'
    }), 501


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)
