import { Badge, ListGroup } from "react-bootstrap";

const CommentsList = (props) => {
  return (
    <>
      <h6 className="mb-3">Commenti</h6>

      <ListGroup>
        {props.comments.map((comment) => (
          <ListGroup.Item key={comment._id} className="d-flex justify-content-between align-items-center mb-2 shadow-sm rounded">
            <span>{comment.comment}</span>
            <Badge className={comment.rate > 3 ? "bg-success" : comment.rate === 3 ? "bg-warning" : "bg-danger"}>{comment.rate}</Badge>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  );
};
export default CommentsList;
