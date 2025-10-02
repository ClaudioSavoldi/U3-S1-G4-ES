import { Component } from "react";
import { Button, Form } from "react-bootstrap";

class AddComment extends Component {
  state = {
    commentText: "",
    rate: 1,
  };
  handleChange = (field, value) => {
    this.setState({ [field]: value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`https://striveschool-api.herokuapp.com/api/comments/`, {
        method: "POST",
        body: JSON.stringify({
          comment: this.state.commentText,
          rate: this.state.rate,
          elementId: this.props.asin,
        }),
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGNkMGE3ZDZmMzAyMjAwMTUxMDgwYmUiLCJpYXQiOjE3NTk0MDg0MzEsImV4cCI6MTc2MDYxODAzMX0.7gUK4kBjiE_KHC7MJZi88JJAvBL7vaIjy1ugkicuEww",
        },
      });

      if (response.ok) {
        console.log("Commento inviato");
        this.setState({ commentText: "", rate: 1 });
      } else {
        console.log("Errore");
      }
    } catch (error) {
      console.log(error);
    }
  };

  render() {
    return (
      <div className="mt-3">
        <h5>Aggiungi un commento</h5>
        <Form onSubmit={this.handleSubmit}>
          <Form.Group className="mb-2">
            <Form.Label>Commento</Form.Label>
            <Form.Control
              placeholder="lascia un commento"
              type="text"
              value={this.state.commentText}
              onChange={(e) => this.handleChange("commentText", e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Voto</Form.Label>
            <Form.Select value={this.state.rate} onChange={(e) => this.handleChange("rate", e.target.value)}>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
            </Form.Select>
          </Form.Group>

          <Button type="submit" variant="success">
            Invia
          </Button>
        </Form>
      </div>
    );
  }
}
export default AddComment;
