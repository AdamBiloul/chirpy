interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

export function UserCard({ user }: { user: User }) {
  return (
    <article>
      <UserIdentity user={user} />
      <UserActions userId={user.id} />
    </article>
  );
}

export function UserIdentity({ user }: { user: User }) {
  return (
    <div>
      <img src={user.avatarUrl} alt="" width={80} />
      <div>
        <strong>{user.displayName}</strong>
        <br />
        <span>@{user.username}</span>
        <p>{user.bio}</p>
      </div>
    </div>
  );
}

export function UserActions({ userId }: { userId: string }) {
  return (
    <div data-user-id={userId}>
      <button type="button">Suivre</button>
      <button type="button">Message</button>
    </div>
  );
}