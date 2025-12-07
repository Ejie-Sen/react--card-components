import pfp from './assets/image.png'

function Card() {

    return (
        <div className="card">
            <img className="card-image" src={pfp} height="150px" alt="pfp" />
            <h2 className="card-title">Sen is Coding</h2>
            <p className="card-text">I'm a working BSIT student in UM tagum and I like reading manhwa</p>
        </div>
    )
}
 export default Card;