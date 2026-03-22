# FuelEU Maritime Compliance Dashboard

## Overview

This project implements a simplified FuelEU Maritime compliance platform.

It includes:

* React + TypeScript frontend dashboard
* Node.js + TypeScript backend API
* PostgreSQL database using Prisma
* Banking, pooling, and route comparison logic.

The goal is to demonstrate clean architecture and full-stack development.

---

## Architecture

The backend follows a **Hexagonal Architecture (Ports & Adapters)**.

Backend structure:

backend/src

* core → domain logic and algorithms
* adapters → HTTP controllers and repositories
* infrastructure → database setup
* server → Express API entry point

Frontend uses **React + Vite + TypeScript**.

---

## Features

### Routes

Displays route information including:

* vessel type
* fuel type
* fuel consumption
* distance
* GHG intensity

### Comparison

Compares baseline and comparison routes.

Formula used:

percentDiff = ((comparison / baseline) − 1) × 100

### Banking

Allows banking of positive compliance balance.

### Pooling

Implements pooling where surplus ships offset deficit ships.

---

## Running the Project

### Backend

cd backend

npm install

npx prisma migrate dev

npm run dev

Server runs on:

http://localhost:3000

---

### Frontend

cd frontend

npm install

npm run dev

Frontend runs on:

http://localhost:5173

---

## Repository

GitHub Repository:

https://github.com/himanshukumar8/fueleu-maritime
