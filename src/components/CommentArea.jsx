import { Component } from "react";
import CommentsList from "./CommentsList";

class CommentArea extends Component {
  state = {
    comments: [],
  };
  // EFFETTUARE UNA GET
  componentDidMount = async () => {
    try {
      const response = await fetch(`https://striveschool-api.herokuapp.com/api/comments/${this.props.asin}`, {
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGNkMGE3ZDZmMzAyMjAwMTUxMDgwYmUiLCJpYXQiOjE3NTk0MDg0MzEsImV4cCI6MTc2MDYxODAzMX0.7gUK4kBjiE_KHC7MJZi88JJAvBL7vaIjy1ugkicuEww",
        },
      });

      if (response.ok) {
        const data = await response.json();
        this.setState({ comments: data });
        console.log(data);
      } else {
        console.log("error while fetching");
      }
    } catch (e) {
      console.log(e);
    }
  };
  render() {
    return (
      <div>
        <CommentsList comments={this.state.comments} />
      </div>
    );
  }
}

export default CommentArea;
