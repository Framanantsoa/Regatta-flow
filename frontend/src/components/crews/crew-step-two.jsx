import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Button } from '../ui/button';
import { TextInput } from '../form/form-fields';
import { AutocompleteInput } from '../form/autocomplete-input';

const MEMBER_GENDER_OPTIONS = [
  { value: 'MALE', label: 'Male' },
  { value: 'FEMALE', label: 'Female' },
];

const SPONSOR_GENDER_OPTIONS = [
  { value: '', label: 'None / Org' },
  { value: 'MALE', label: 'Male' },
  { value: 'FEMALE', label: 'Female' },
];

export function CrewStepTwo({
  members = [],
  sponsors = [],
  fieldErrors = {},
  onAddMember,
  onRemoveMember,
  onMemberChange,
  onSelectMember,
  onAddSponsor,
  onRemoveSponsor,
  onSponsorChange,
  onSelectSponsor,
}) {
  return (
    <div>
      <div className="level mb-3">
        <div className="level-left">
          <div>
            <h2 className="title is-5 has-text-link-dark mb-1">
              Step 2 — Crew Members & Season Sponsors
            </h2>
            <p className="has-text-grey is-size-7">
              Select an existing member or sponsor from autocomplete to reuse their record, or type a new name.
            </p>
          </div>
        </div>
      </div>

      {/* MEMBERS SECTION */}
      <div className="mb-5">
        <div className="level mb-3">
          <div className="level-left">
            <h3 className="title is-6 is-italic has-text-grey mb-0">
              Crew Members ({members.length})
            </h3>
          </div>
          <div className="level-right">
            <Button
              type="button"
              variant="secondary"
              size="is-small"
              icon={PlusIcon}
              onClick={onAddMember}
            >
              Add Member
            </Button>
          </div>
        </div>

        {fieldErrors.members && typeof fieldErrors.members === 'string' && (
          <p className="help is-danger mb-3">{fieldErrors.members}</p>
        )}

        {members.length === 0 ? (
          <div className="notification is-light is-size-7 has-text-grey">
            No crew members added yet. Click <strong>Add Member</strong> to add one.
          </div>
        ) : (
          members.map((member, index) => {
            const isExistingMember = Boolean(member.member_id);
            return (
              <div
                key={member._key ?? index}
                className="box has-background-white-bis p-3 mb-3"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <div className="level is-mobile mb-2">
                  <div className="level-left">
                    <div className="tags mb-0">
                      <span className="tag is-info is-light has-text-weight-semibold">
                        Member #{index + 1}
                      </span>
                      {isExistingMember && (
                        <span className="tag is-success is-light has-text-weight-semibold">
                          Existing #{member.member_id}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="level-right">
                    <button
                      type="button"
                      className="button is-danger is-light is-small"
                      onClick={() => onRemoveMember(index)}
                      title="Remove member"
                    >
                      <span className="icon is-small">
                        <TrashIcon style={{ width: '0.95rem', height: '0.95rem' }} />
                      </span>
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

                <div className="columns is-multiline">
                  <div className={isExistingMember ? 'column is-12' : 'column is-5'}>
                    <AutocompleteInput
                      id={`member_name_${index}`}
                      name={`member_name_${index}`}
                      label="Member Name"
                      placeholder="e.g. Patrick Randria"
                      lookupEndpoint="/api/crews/lookup/member"
                      value={member.member_name}
                      onChange={(e) => onMemberChange(index, 'member_name', e.target.value)}
                      onSelectSuggestion={(item) => onSelectMember(index, item)}
                      error={fieldErrors[`members[${index}].member_name`]}
                      required
                    />
                  </div>

                  {!isExistingMember && (
                    <>
                      <div className="column is-4">
                        <TextInput
                          id={`member_birthday_${index}`}
                          name={`member_birthday_${index}`}
                          label="Birthday"
                          type="date"
                          value={member.member_birthday}
                          onChange={(e) =>
                            onMemberChange(index, 'member_birthday', e.target.value)
                          }
                          error={fieldErrors[`members[${index}].member_birthday`]}
                        />
                      </div>

                      <div className="column is-3">
                        <div className="field">
                          <label className="label has-text-dark">Gender</label>
                          <div className="buttons has-addons mt-1">
                            {MEMBER_GENDER_OPTIONS.map((opt) => {
                              const selected = member.gender === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  className={`button is-small ${
                                    selected ? 'is-link has-text-weight-semibold' : 'is-white'
                                  }`}
                                  onClick={() => onMemberChange(index, 'gender', opt.value)}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                          {fieldErrors[`members[${index}].gender`] && (
                            <p className="help is-danger">
                              {fieldErrors[`members[${index}].gender`]}
                            </p>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <hr className="my-4" style={{ backgroundColor: '#edf2f7' }} />

      {/* SPONSORS SECTION */}
      <div>
        <div className="level mb-3">
          <div className="level-left">
            <h3 className="title is-6 is-italic has-text-grey mb-0">
              Season Sponsors ({sponsors.length})
            </h3>
          </div>
          <div className="level-right">
            <Button
              type="button"
              variant="secondary"
              size="is-small"
              icon={PlusIcon}
              onClick={onAddSponsor}
            >
              Add Sponsor
            </Button>
          </div>
        </div>

        {fieldErrors.sponsors && typeof fieldErrors.sponsors === 'string' && (
          <p className="help is-danger mb-3">{fieldErrors.sponsors}</p>
        )}

        {sponsors.length === 0 ? (
          <div className="notification is-light is-size-7 has-text-grey">
            No sponsors added yet. Click <strong>Add Sponsor</strong> if the ship has sponsors this season.
          </div>
        ) : (
          sponsors.map((sponsor, index) => {
            const isExistingSponsor = Boolean(sponsor.sponsor_id);
            return (
              <div
                key={sponsor._key ?? index}
                className="box has-background-white-bis p-3 mb-3"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <div className="level is-mobile mb-2">
                  <div className="level-left">
                    <div className="tags mb-0">
                      <span className="tag is-link is-light has-text-weight-semibold">
                        Sponsor #{index + 1}
                      </span>
                      {isExistingSponsor && (
                        <span className="tag is-success is-light has-text-weight-semibold">
                          Existing #{sponsor.sponsor_id}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="level-right">
                    <button
                      type="button"
                      className="button is-danger is-light is-small"
                      onClick={() => onRemoveSponsor(index)}
                      title="Remove sponsor"
                    >
                      <span className="icon is-small">
                        <TrashIcon style={{ width: '0.95rem', height: '0.95rem' }} />
                      </span>
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

                <div className="columns is-multiline">
                  <div className={isExistingSponsor ? 'column is-8' : 'column is-5'}>
                    <AutocompleteInput
                      id={`sponsor_name_${index}`}
                      name={`sponsor_name_${index}`}
                      label="Sponsor Name"
                      placeholder="e.g. Oceanic Logistics"
                      lookupEndpoint="/api/crews/lookup/sponsor"
                      value={sponsor.sponsor_name}
                      onChange={(e) => onSponsorChange(index, 'sponsor_name', e.target.value)}
                      onSelectSuggestion={(item) => onSelectSponsor(index, item)}
                      error={fieldErrors[`sponsors[${index}].sponsor_name`]}
                      required
                    />
                  </div>

                  {!isExistingSponsor && (
                    <div className="column is-4">
                      <div className="field">
                        <label className="label has-text-dark">Gender (Optional)</label>
                        <div className="buttons has-addons mt-1">
                          {SPONSOR_GENDER_OPTIONS.map((opt) => {
                            const selected = (sponsor.gender ?? '') === opt.value;
                            return (
                              <button
                                key={opt.label}
                                type="button"
                                className={`button is-small ${
                                  selected ? 'is-link has-text-weight-semibold' : 'is-white'
                                }`}
                                onClick={() => onSponsorChange(index, 'gender', opt.value)}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                        {fieldErrors[`sponsors[${index}].gender`] && (
                          <p className="help is-danger">
                            {fieldErrors[`sponsors[${index}].gender`]}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className={isExistingSponsor ? 'column is-4' : 'column is-3'}>
                    <TextInput
                      id={`spent_money_${index}`}
                      name={`spent_money_${index}`}
                      label="Spent Money (Optional)"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      value={sponsor.spent_money}
                      onChange={(e) => onSponsorChange(index, 'spent_money', e.target.value)}
                      error={fieldErrors[`sponsors[${index}].spent_money`]}
                    />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default CrewStepTwo;
