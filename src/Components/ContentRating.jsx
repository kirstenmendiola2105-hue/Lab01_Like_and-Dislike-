import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();

    this.state = {
      likes: 0,
      dislikes: 0,
     
  
  handleLike:() => {
    this.setState((prevState) => ({
      likes: prevState.likes + 1
    }));
  },

  handleDislike:()=> {
    this.setState((prevState) => ({
      dislikes: prevState.dislikes + 1
    }));
  }
}
  }

  render() {
    return (
      <>
        <div className="content-rating">
           <p>
            <strong>FUN FACTS:</strong> <br />
            Mount Everest isn't the tallest mountain on Earth.
            <br />
            Mauna Kea and Mauna Loa in Hawaii, the twin volcanoes, are taller
            than Mount Everest as 4.2km of their height is submerged underwater.
            <br />
            The twin volcanoes measure a staggering 10.2km in total, compared to
            Everest’s paltry 8.8km.
          </p>

           <div className="rating-buttons">
            <button   className='like-buttons' onClick={this.state.handleLike}>
              Like ({this.state.likes})
            </button>

            <button className='dislike-buttons' onClick={this.state.handleDislike}>
              Dislikes ({this.state.dislikes})
            </button>
          </div>
        </div>
      </>
    );
  }
}

export default ContentRating;