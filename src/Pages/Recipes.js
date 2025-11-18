import maggie1 from '../Images/masala-maggie.jpg'
import maggie2 from '../Images/veg-cheese-maggie.webp'
import maggie3 from '../Images/veg-loaded-maggie.jpg'

import "../App.css"; // we’ll add styles here

export default function Recipes(){
    const recipes=[
        {
            name:"Classic Masala Maggie",
            time:"5 min",
            img:maggie1,
            ingredients:["1 pack Maggie","1 cup water","1 tbsp oil","1 green chili (Optional"],
            steps:["Heat oil","saute chili","Add water &tastemaker","Add noodles & cook for 2-3 mins"]
        },
         {
      name: "Cheese Maggi",
      time: "7 min",
      img:maggie2,
      ingredients: ["1 pack Maggi", "Cheese slice", "1 cup milk or water", "Butter"],
      steps: ["Cook Maggi in milk/water", "Add tastemaker", "Add cheese & mix"]
    },
    {
      name: "Veg Loaded Maggi",
      time: "10 min",
      img: maggie3,
      ingredients: ["Maggi", "Chopped veggies (carrot, capsicum, peas)", "1 onion", "Spices"],
      steps: ["Sauté veggies", "Add water & tastemaker", "Add noodles & cook"]
    }

    ];

    return(
        <div className='recipes-page'>
            <h2 className="text-centre text-warning fw-bold mb-4">Our Maggie Recipes</h2>
            <div className="row">
                {recipes.map((r,i)=>(
                    <div key={i} className="col-md-4 mb-4 d-flex">
                        <div className="card  recipe-card shadow-sm border-warning d-flex flex-column h-100">
                            <img src={r.img} className="recipe-img card-img-top "  alt={r.name}/>
                            <div className="card-body ">
                                <h5 className="card-titile text-danger fw-bold">{r.name}</h5>
                                <p className="card-text"><strong>{r.time}</strong></p>
                                <h6>Ingredients:</h6>
                                <ul>
                                    {r.ingredients.map((ing,idx)=><li key={idx}>{ing}</li>)}

                                </ul>
                                <h6>Steps:</h6>
                                <ol>
                                    {r.steps.map((st,idx)=><li key={idx}>{st}</li>)
                                    }
                                </ol>
                            </div>
                            </div>
                            </div>
                ))}
            </div>
        </div>
    );

}