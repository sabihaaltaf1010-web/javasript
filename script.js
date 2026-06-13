

        function checkScholarship(){

            var age =
            Number(document.getElementById("age").value);

            var marks =
            Number(document.getElementById("marks").value);

            if(age >= 18){

                if(marks >= 85){

                    document.getElementById("result").innerHTML =
                    "✅ You are eligible.";

                    document.getElementById("scholarshipPage").style.display =
                    "block";

                }
                else{

                    document.getElementById("result").innerHTML =
                    "❌ Marks must be 85 or above.";

                    document.getElementById("scholarshipPage").style.display =
                    "none";

                }

            }
            else{

                document.getElementById("result").innerHTML =
                "❌ Age must be 18 or above.";

                document.getElementById("scholarshipPage").style.display =
                "none";

            }

        }

    