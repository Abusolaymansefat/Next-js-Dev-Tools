import React from 'react';

const StoryDatailsPage = async ({ params }) => {
      const result = await params;
      console.log(result)
      return (
            <div>
                  <h1>Story Details page </h1>
            </div>
      );
};

export default StoryDatailsPage;