# User Auth

A simple user registration and login app built with FastAPI, MySQL, and HTML/CSS/JavaScript.

## Setup

1. Make sure Python and MySQL are installed.
2. In `backend`, create a `.env` file with your MySQL details:

   ```env
   ROOT=your_mysql_username
   PASSWORD=your_mysql_password
   PORT=3306
   DATABASE=auth
   ```

3. Open a terminal in `backend`, then install the packages:

   ```bash
   python -m pip install fastapi uvicorn sqlalchemy pymysql python-dotenv bcrypt
   ```

4. Create the database tables by running `auth.sql` in MySQL, or run:

   ```bash
   python models.py
   ```

## Run

From the `backend` folder, start the app:

```bash
python -m uvicorn main:app --reload
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser.

## Main endpoints

- `POST /register` — create an account
- `POST /login` — log in
- `PUT /users/password` — change a password

## Website screenshot Link

Open [https://github.com/PraiseDosumu/UserAuth/issues/1#issue-6840771335](https://github.com/PraiseDosumu/UserAuth/issues/1#issue-6840771335) in your browser.