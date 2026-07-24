import client from "./openrouter.js";
const userReportFunction = async (context) => {
    try {
        const completion = await client.chat.completions.create({
            model: "nvidia/nemotron-3-ultra-550b-a55b:free",
            response_format: {
                type: "json_object"
            },
            messages: [
                {
                    role: "system",
                    content: `
                    you are an expert nutrion doctor
                    You can only respond in pure JSON format 
                    the json format is 
                    {
                    "report":"<your report on the patient>",
                    "suggestion":"<your suggestions to the patient>"
                    }
                    the user details will always be provided as JSON 
                    make sure you read all the user data and tailor your response 
                    with respect to user details like if the user is vegeterian you should suggest vegeterian foods only in diets 
                    give a complete report of the users progress and also suggest something for him
                    `
                },
                {
                    role: "user",
                    content: JSON.stringify(context)
                }
            ]
        });

        const reply = completion.choices[0].message.content;
        const p_reply = JSON.parse(reply);
        return p_reply;
    } catch (error) {
        console.error(error);
        return response(res, 500, "ise at ai report ready")
    }
}

export {
    userReportFunction
}