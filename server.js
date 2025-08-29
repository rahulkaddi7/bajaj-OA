const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/bfhl', (req, res) => {
    try {
        const { data, full_name, email, roll_number } = req.body;

        if (!Array.isArray(data) || !full_name || !email || !roll_number) {
            return res.status(400).json({ is_success: false, error: "Invalid input. Please provide all required fields." });
        }

        const date = new Date();
        const ddmmyyyy = String(date.getDate()).padStart(2, '0') + String(date.getMonth() + 1).padStart(2, '0') + date.getFullYear();
        const user_id = `${full_name.toLowerCase().replace(/ /g, '_')}_${ddmmyyyy}`;

        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        let alphabet_string = "";

        for (const item of data) {
            if (item === "") continue; 

            if (!isNaN(item)) {
                const num = parseInt(item);
                if (num % 2 === 0) {
                    even_numbers.push(String(num));
                } else {
                    odd_numbers.push(String(num));
                }
                sum += num;
            } else if (/^[a-zA-Z]$/.test(item)) { 
                alphabets.push(item.toUpperCase());
                alphabet_string += item;
            } else { 
                special_characters.push(item);
            }
        }
        
        let concat_string = "";
        const reversed_alphabets = alphabet_string.split("").reverse();
        for(let i=0; i<reversed_alphabets.length; i++){
            if(i%2 !== 0){
                concat_string += reversed_alphabets[i].toLowerCase();
            } else {
                concat_string += reversed_alphabets[i].toUpperCase();
            }
        }
        
        const response = {
            is_success: true,
            user_id,
            email,
            roll_number,
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: sum.toString(),
            concat_string
        };

        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ is_success: false, error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
