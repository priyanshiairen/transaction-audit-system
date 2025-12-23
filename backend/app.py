from flask import Flask, request, jsonify
from models import db, User, Transaction
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///db.sqlite3"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

# CREATE DATABASE & SAMPLE DATA (Flask 3 compatible)
with app.app_context():
    db.create_all()

    if User.query.count() == 0:
        user1 = User(name="Alice", balance=1000)
        user2 = User(name="Bob", balance=500)
        db.session.add_all([user1, user2])
        db.session.commit()

@app.route("/transfer", methods=["POST"])
def transfer():
    data = request.json

    sender_id = data.get("sender_id")
    receiver_id = data.get("receiver_id")
    amount = data.get("amount")

    sender = User.query.get(sender_id)
    receiver = User.query.get(receiver_id)

    if not sender or not receiver:
        return jsonify({"error": "User not found"}), 404

    if sender.balance < amount:
        return jsonify({"error": "Insufficient balance"}), 400

    try:
        sender.balance -= amount
        receiver.balance += amount

        txn = Transaction(
            sender_id=sender_id,
            receiver_id=receiver_id,
            amount=amount,
            status="SUCCESS"
        )

        db.session.add(txn)
        db.session.commit()

        return jsonify({"message": "Transfer successful"}), 200

    except Exception:
        db.session.rollback()
        return jsonify({"error": "Transfer failed"}), 500


@app.route("/transactions/<int:user_id>")
def history(user_id):
    txns = Transaction.query.filter(
        (Transaction.sender_id == user_id) |
        (Transaction.receiver_id == user_id)
    ).all()

    result = []
    for t in txns:
        result.append({
            "sender_id": t.sender_id,
            "receiver_id": t.receiver_id,
            "amount": t.amount,
            "timestamp": t.timestamp,
            "status": t.status
        })

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)
