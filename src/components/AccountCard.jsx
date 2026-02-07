import {
  Card,
  CardContent,
  CardActions,
  IconButton,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

/**
 * AccountCard Component
 *
 * Displays a social media account's information in a Material UI Card.
 * Shows platform name, followers count, engagement rate, and posts count.
 * Provides edit and delete action buttons.
 *
 * @param {Object} props - Component props
 * @param {Object} props.account - Account object containing platform data
 * @param {string} props.account.id - Unique account identifier
 * @param {string} props.account.platformName - Name of the social media platform
 * @param {number} props.account.followersCount - Number of followers
 * @param {number} props.account.engagementRate - Engagement rate percentage
 * @param {number} props.account.postsCount - Total number of posts
 * @param {Function} props.onEdit - Callback function when edit button is clicked
 * @param {Function} props.onDelete - Callback function when delete button is clicked
 */
function AccountCard({ account, onEdit, onDelete }) {
  const handleEdit = () => {
    onEdit(account);
  };

  const handleDelete = () => {
    onDelete(account);
  };

  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3">
      <Card className="h-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardContent className="pb-2">
          <Typography
            variant="h5"
            component="h2"
            gutterBottom
            className="fw-bold mb-3 text-gray-800 dark:text-gray-100"
          >
            {account.platformName}
          </Typography>

          <div className="mt-3 space-y-2">
            <Typography
              variant="body2"
              color="text.secondary"
              className="mb-2 transition-colors duration-200 hover:text-gray-700"
            >
              <strong className="font-semibold">Followers:</strong>{" "}
              {account.followersCount.toLocaleString()}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              className="mb-2 transition-colors duration-200 hover:text-gray-700"
            >
              <strong className="font-semibold">Engagement Rate:</strong>{" "}
              {account.engagementRate}%
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              className="mb-0 transition-colors duration-200 hover:text-gray-700"
            >
              <strong className="font-semibold">Posts:</strong>{" "}
              {account.postsCount.toLocaleString()}
            </Typography>
          </div>
        </CardContent>

        <CardActions className="justify-content-end px-3 pb-3 pt-0">
          <IconButton
            aria-label="edit account"
            color="primary"
            onClick={handleEdit}
            size="small"
            className="transition-all duration-200 hover:scale-110 hover:bg-blue-50"
          >
            <EditIcon />
          </IconButton>

          <IconButton
            aria-label="delete account"
            color="error"
            onClick={handleDelete}
            size="small"
            className="transition-all duration-200 hover:scale-110 hover:bg-red-50"
          >
            <DeleteIcon />
          </IconButton>
        </CardActions>
      </Card>
    </div>
  );
}

export default AccountCard;
