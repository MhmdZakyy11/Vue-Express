// Import express
const express = require('express');

// Import jwt
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // Get token from Authorization header
    const authHeader = req.headers['authorization'];
    
    console.log('Auth Header:', authHeader); // DEBUG
    
    if (!authHeader) {
        return res.status(401).json({ 
            success: false,
            message: 'Unauthenticated.' 
        });
    }

    // Split "Bearer" from token
    const token = authHeader.split(' ')[1];
    console.log('Token setelah split:', token); // DEBUG
    
    if (!token) {
        return res.status(401).json({ 
            success: false,
            message: 'Token tidak ditemukan' 
        });
    }

    // Verify token
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            console.log('JWT Error:', err); // DEBUG
            return res.status(401).json({ 
                success: false,
                message: 'Invalid token' 
            });
        }
        console.log('Decoded:', decoded); // DEBUG
        req.userId = decoded.id;
        next();
    });
};

module.exports = verifyToken;
