const Card=({name="laptop" , age=28})=>{





    console.log(Boolean([]));
    console.log(Boolean({}));
    console.log(Boolean(""));
    console.log(Boolean("23"));
    console.log(Boolean(undefined));
    console.log(Boolean(null));
    console.log(Boolean(NaN));

    return (
        <div>

            <h2>{name}</h2>
            <p>age:{age}</p>
            <br />
        </div>
    )
}

export default Card